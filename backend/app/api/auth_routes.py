from flask import request, jsonify, Blueprint
from .. import db
from ..models.user import User
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity, get_jwt
from datetime import timedelta, datetime

# Create a Blueprint for authentication routes
auth = Blueprint('auth', __name__)

def create_response(success, data=None, error=None, status_code=200):
    response = {"success": success}
    if data is not None:
        response['data'] = data
    if error is not None:
        response['error'] = error
    return jsonify(response), status_code

@auth.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    required_fields = ['firstName', 'lastName', 'email', 'password']
    if not all(field in data for field in required_fields):
        return create_response(False, error={"message": "Missing required fields"}, status_code=400)

    if User.query.filter_by(email=data['email']).first():
        return create_response(False, error={"message": "Email already registered"}, status_code=409)

    new_user = User(
        first_name=data['firstName'],
        last_name=data['lastName'],
        email=data['email'],
        phone=data.get('phone'),
        user_type='visitor'
    )
    new_user.password = data['password']
    
    db.session.add(new_user)
    db.session.commit()

    return create_response(True, data={"message": "User registered successfully"}, status_code=201)

@auth.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data or not data.get('email') or not data.get('password'):
        return create_response(False, error={"message": "Missing email or password"}, status_code=400)

    user = User.query.filter_by(email=data['email']).first()

    if user and user.verify_password(data['password']):
        expires = timedelta(hours=24)
        expires_at = datetime.utcnow() + expires

        claims = {
            "email": user.email,
            "userType": user.user_type
        }
        access_token = create_access_token(
            identity=str(user.id), 
            additional_claims=claims, 
            expires_delta=expires
        )
        
        response_data = {
            "token": access_token,
            "user": {
                "id": str(user.id),
                "firstName": user.first_name,
                "lastName": user.last_name,
                "email": user.email,
                "phone": user.phone,
                "userType": user.user_type
            },
            "expiresAt": expires_at.isoformat() + "Z"
        }
        
        return create_response(True, data=response_data)

    return create_response(False, error={"message": "Invalid email or password"}, status_code=401)

@auth.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)

    if not user:
        return create_response(False, error={"message": "User not found"}, status_code=404)

    user_data = {
        "id": str(user.id),
        "firstName": user.first_name,
        "lastName": user.last_name,
        "email": user.email,
        "phone": user.phone,
        "userType": user.user_type
    }
    return create_response(True, data=user_data)

@auth.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    return create_response(True, data={"message": "Logout successful"})
