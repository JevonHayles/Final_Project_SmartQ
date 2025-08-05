from flask import request, jsonify, Blueprint
from .. import db
from ..models.parish import Parish
from ..models.branch import Branch
from ..models.service import Service
from flask_jwt_extended import jwt_required, get_jwt

admin = Blueprint('admin', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@admin.route('/parishes', methods=['POST'])
@jwt_required()
def create_parish():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    data = request.get_json()
    if not data or not data.get('name'):
        return create_response(False, error={"message": "Missing parish name"}, status_code=400)

    try:
        new_parish = Parish(name=data['name'])
        db.session.add(new_parish)
        db.session.commit()
        return create_response(True, data={"id": str(new_parish.id), "name": new_parish.name}, status_code=201)
    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)


@admin.route('/branches', methods=['POST'])
@jwt_required()
def create_branch():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    data = request.get_json()
    required_fields = ['name', 'address', 'phone', 'parishId']
    if not all(field in data for field in required_fields):
        return create_response(False, error={"message": "Missing required fields"}, status_code=400)

    try:
        new_branch = Branch(
            name=data['name'],
            address=data['address'],
            phone=data['phone'],
            parish_id=data['parishId']
        )
        db.session.add(new_branch)
        db.session.commit()
        return create_response(True, data={"id": str(new_branch.id), "name": new_branch.name}, status_code=201)
    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)


@admin.route('/services', methods=['POST'])
@jwt_required()
def create_service():
    claims = get_jwt()
    if claims.get('userType') != 'staff':
        return create_response(False, error={"message": "Staff access required"}, status_code=403)

    data = request.get_json()
    required_fields = ['name', 'durationMinutes']
    if not all(field in data for field in required_fields):
        return create_response(False, error={"message": "Missing required fields"}, status_code=400)

    try:
        new_service = Service(
            name=data['name'],
            description=data.get('description'),
            duration_minutes=data['durationMinutes'],
            price=data.get('price')
        )
        db.session.add(new_service)
        db.session.commit()
        return create_response(True, data={"id": str(new_service.id), "name": new_service.name}, status_code=201)
    except Exception as e:
        db.session.rollback()
        return create_response(False, error={"message": str(e)}, status_code=500)