from flask import request, jsonify, Blueprint
from ..models.parish import Parish
from ..models.branch import Branch
from ..models.service import Service

locations = Blueprint('locations', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@locations.route('/parishes', methods=['GET'])
def get_parishes():
    try:
        parishes = Parish.query.order_by(Parish.name).all()
        parishes_data = [{"id": str(p.id), "name": p.name} for p in parishes]
        return create_response(True, data=parishes_data)
    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@locations.route('/branches', methods=['GET'])
def get_branches():
    parish_id = request.args.get('parish_id')
    try:
        query = Branch.query
        if parish_id:
            query = query.filter_by(parish_id=parish_id)
        
        branches = query.order_by(Branch.name).all()
        
        branches_data = [{
            "id": str(b.id),
            "name": b.name,
            "parishId": str(b.parish_id),
            "address": b.address,
            "phone": b.phone
        } for b in branches]
        
        return create_response(True, data=branches_data)
    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)

@locations.route('/services', methods=['GET'])
def get_services():
    try:
        services = Service.query.filter_by(is_active=True).order_by(Service.name).all()
        services_data = [{
            "id": str(s.id),
            "name": s.name,
            "description": s.description,
            "durationMinutes": s.duration_minutes,
            "price": str(s.price) if s.price is not None else None
        } for s in services]
        return create_response(True, data=services_data)
    except Exception as e:
        return create_response(False, error={"message": str(e)}, status_code=500)