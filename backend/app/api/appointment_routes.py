from flask import request, jsonify, Blueprint
from .. import db
from ..models.appointment import Appointment
from ..models.service import Service
from ..services.time_slot_service import find_available_slots
from flask_jwt_extended import jwt_required, get_jwt_identity
import datetime

appointments = Blueprint('appointments', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@appointments.route('/time-slots', methods=['GET'])
def get_time_slots():
    date_str = request.args.get('date')
    branch_id = request.args.get('branch_id')
    service_id = request.args.get('service_id')

    if not all([date_str, branch_id, service_id]):
        return create_response(False, error={"message": "Missing required query parameters"}, status_code=400)

    try:
        requested_date = datetime.date.fromisoformat(date_str)
        slots = find_available_slots(branch_id, service_id, requested_date)
        
        slots_data = [{"time": slot, "isAvailable": True} for slot in slots]
        return create_response(True, data=slots_data)

    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@appointments.route('', methods=['POST'])
@jwt_required()
def book_appointment():
    user_id = get_jwt_identity()
    
    data = request.get_json()
    required_fields = ['branchId', 'serviceId', 'date', 'time']
    if not all(field in data for field in required_fields):
        return create_response(False, error={"message": "Missing required fields"}, status_code=400)

    try:
        appointment_date = datetime.date.fromisoformat(data['date'])
        appointment_time = datetime.datetime.strptime(data['time'], '%I:%M %p').time()

        new_appointment = Appointment(
            user_id=user_id,
            service_id=data['serviceId'],
            branch_id=data['branchId'],
            appointment_date=appointment_date,
            appointment_time=appointment_time,
            notes=data.get('notes')
        )
        db.session.add(new_appointment)
        db.session.commit()
        
        return create_response(True, data={"appointmentId": str(new_appointment.id)}, status_code=201)

    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)


@appointments.route('', methods=['GET'])
@jwt_required()
def get_user_appointments():
    user_id = get_jwt_identity()
    
    try:
        user_appointments = Appointment.query.filter_by(user_id=user_id).order_by(Appointment.appointment_date.desc()).all()
        
        appointments_data = [{
            "id": str(app.id),
            "date": app.appointment_date.isoformat(),
            "time": app.appointment_time.strftime('%I:%M %p'),
            "status": app.status,
            "serviceName": app.service.name,
            "branchName": app.branch.name,
            "notes": app.notes
        } for app in user_appointments]
        
        return create_response(True, data=appointments_data)
        
    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)


@appointments.route('/<uuid:appointment_id>/reschedule', methods=['PUT'])
@jwt_required()
def reschedule_appointment(appointment_id):
    appointment = Appointment.query.get_or_404(str(appointment_id))
    current_user_id = get_jwt_identity()

    if str(appointment.user_id) != current_user_id:
        return create_response(False, error={"message": "Forbidden"}, status_code=403)

    data = request.get_json()
    if not data or not data.get('date') or not data.get('time'):
        return create_response(False, error={"message": "Missing date or time"}, status_code=400)
        
    try:
        appointment.appointment_date = datetime.date.fromisoformat(data['date'])
        appointment.appointment_time = datetime.datetime.strptime(data['time'], '%I:%M %p').time()
        appointment.status = 'rescheduled'
        db.session.commit()
        return create_response(True, data={"message": "Appointment rescheduled successfully"})
        
    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)


@appointments.route('/<uuid:appointment_id>', methods=['DELETE'])
@jwt_required()
def cancel_appointment(appointment_id):
    appointment = Appointment.query.get_or_404(str(appointment_id))
    current_user_id = get_jwt_identity()

    if str(appointment.user_id) != current_user_id:
        return create_response(False, error={"message": "Forbidden"}, status_code=403)
        
    try:
        appointment.status = 'cancelled'
        db.session.commit()
        return create_response(True, data={"message": "Appointment cancelled successfully"})
        
    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)