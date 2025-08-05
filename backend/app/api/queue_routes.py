from flask import request, jsonify, Blueprint
from .. import db
from ..models.queue_item import QueueItem
from ..models.user import User
from ..models.appointment import Appointment
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from datetime import date
import time

queue = Blueprint('queue', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@queue.route('', methods=['GET'])
@jwt_required()
def get_queue():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)
    
    user_id = get_jwt_identity()
    staff_user = User.query.get(user_id)
    if not staff_user or not staff_user.branch_id:
        return create_response(False, error={"message": "Staff member not assigned to a branch"}, status_code=400)

    try:
        queue_items = db.session.query(QueueItem).outerjoin(Appointment).filter(
            db.or_(
                QueueItem.is_walk_in == True, 
                Appointment.branch_id == staff_user.branch_id
            ),
            QueueItem.status != 'completed',
            db.or_(
                QueueItem.is_walk_in == True,
                Appointment.appointment_date == date.today()
            )
        ).order_by(db.case(
            (QueueItem.is_walk_in == True, 2), 
            else_=1
        ), Appointment.appointment_time).all()

        queue_data = [{
            "id": str(item.id),
            "ticketNumber": item.ticket_number,
            "customerName": item.customer_name,
            "serviceName": item.service_name,
            "status": item.status,
            "isWalkIn": item.is_walk_in,
            "appointmentTime": item.appointment.appointment_time.strftime('%I:%M %p') if item.appointment else None
        } for item in queue_items]
        
        return create_response(True, data=queue_data)

    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@queue.route('/walk-in', methods=['POST'])
@jwt_required()
def add_walk_in():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    data = request.get_json()
    required_fields = ['name', 'service']
    if not all(field in data for field in required_fields):
        return create_response(False, error={"message": "Missing required fields"}, status_code=400)

    try:
        ticket_number = f"W-{int(time.time()) % 10000}"
        new_queue_item = QueueItem(
            ticket_number=ticket_number,
            customer_name=data['name'],
            service_name=data['service'],
            is_walk_in=True,
            status='waiting'
        )
        db.session.add(new_queue_item)
        db.session.commit()
        
        return create_response(True, data={"queueItemId": str(new_queue_item.id)}, status_code=201)

    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)

@queue.route('/<uuid:queue_item_id>/status', methods=['PUT'])
@jwt_required()
def update_queue_item_status(queue_item_id):
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)
        
    data = request.get_json()
    new_status = data.get('status')
    if not new_status:
        return create_response(False, error={"message": "Missing status"}, status_code=400)

    try:
        item = QueueItem.query.get_or_404(str(queue_item_id))
        item.status = new_status
        item.served_by_staff_id = get_jwt_identity()
        db.session.commit()
        
        return create_response(True, data={"message": "Status updated successfully"})

    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)
