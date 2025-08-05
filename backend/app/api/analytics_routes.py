from flask import request, jsonify, Blueprint
from .. import db
from ..models.appointment import Appointment
from ..models.queue_item import QueueItem
from ..models.service import Service
from ..models.user import User
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from datetime import date, timedelta, datetime
from sqlalchemy import func, extract

analytics = Blueprint('analytics', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@analytics.route('/dashboard', methods=['GET'])
@jwt_required()
def get_dashboard_stats():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    user_id = get_jwt_identity()
    staff_user = User.query.get(user_id)
    if not staff_user or not staff_user.branch_id:
        return create_response(False, error={"message": "Staff not assigned to a branch"}, status_code=400)

    try:
        today = date.today()
        base_query = Appointment.query.filter(
            Appointment.branch_id == staff_user.branch_id,
            Appointment.appointment_date == today
        )
        total_appointments = base_query.count()
        completed_appointments = base_query.filter(Appointment.status == 'completed').count()
        waiting_in_queue = db.session.query(QueueItem).join(Appointment).filter(
            Appointment.branch_id == staff_user.branch_id,
            Appointment.appointment_date == today,
            QueueItem.status == 'waiting'
        ).count()

        dashboard_data = {
            "totalAppointments": total_appointments,
            "completedAppointments": completed_appointments,
            "waitingInQueue": waiting_in_queue,
            "averageWaitTimeMinutes": 25,
            "peakHour": "2:00 PM"
        }
        return create_response(True, data=dashboard_data)

    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@analytics.route('/daily', methods=['GET'])
@jwt_required()
def get_daily_metrics():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    user_id = get_jwt_identity()
    staff_user = User.query.get(user_id)
    if not staff_user or not staff_user.branch_id:
        return create_response(False, error={"message": "Staff not assigned to a branch"}, status_code=400)

    try:
        today = date.today()
        appts_by_hour = db.session.query(
            extract('hour', Appointment.appointment_time).label('hour'),
            func.count(Appointment.id).label('count')
        ).filter(
            Appointment.branch_id == staff_user.branch_id,
            Appointment.appointment_date == today
        ).group_by('hour').order_by('hour').all()

        appointments_by_hour_data = []
        for row in appts_by_hour:
            hour_24 = row.hour
            am_pm = "AM" if hour_24 < 12 else "PM"
            hour_12 = hour_24 if hour_24 <= 12 else hour_24 - 12
            if hour_12 == 0: hour_12 = 12
            appointments_by_hour_data.append({"hour": f"{hour_12} {am_pm}", "count": row.count})

        services_breakdown = db.session.query(
            Service.name.label('serviceName'),
            func.count(Appointment.id).label('count')
        ).join(Service).filter(
            Appointment.branch_id == staff_user.branch_id,
            Appointment.appointment_date == today
        ).group_by('serviceName').order_by(func.count(Appointment.id).desc()).all()

        daily_data = {
            "date": today.isoformat(),
            "appointmentsByHour": appointments_by_hour_data,
            "servicesBreakdown": [{"serviceName": row.serviceName, "count": row.count} for row in services_breakdown]
        }
        return create_response(True, data=daily_data)

    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@analytics.route('/weekly', methods=['GET'])
@jwt_required()
def get_weekly_metrics():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)
    weekly_data = {"message": "Weekly metrics placeholder"}
    return create_response(True, data=weekly_data)

@analytics.route('/monthly', methods=['GET'])
@jwt_required()
def get_monthly_metrics():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)
    monthly_data = {"message": "Monthly metrics placeholder"}
    return create_response(True, data=monthly_data)