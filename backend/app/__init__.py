from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import random
from datetime import date, time

from config import config

db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager() 

def create_app(config_name='default'):
    app = Flask(__name__)
    
    app.config.from_object(config[config_name])
    
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    CORS(app)

    from .api.auth_routes import auth as auth_blueprint
    from .api.location_routes import locations as locations_blueprint
    from .api.appointment_routes import appointments as appointments_blueprint
    from .api.queue_routes import queue as queue_blueprint
    from .api.analytics_routes import analytics as analytics_blueprint
    from .api.admin_routes import admin as admin_blueprint

    app.register_blueprint(auth_blueprint, url_prefix='/api/auth')
    app.register_blueprint(locations_blueprint, url_prefix='/api')
    app.register_blueprint(appointments_blueprint, url_prefix='/api/appointments')
    app.register_blueprint(queue_blueprint, url_prefix='/api/queue')
    app.register_blueprint(analytics_blueprint, url_prefix='/api/analytics')
    app.register_blueprint(admin_blueprint, url_prefix='/api/admin')

    return app
