import uuid
from .. import db
from sqlalchemy.dialects.postgresql import UUID

class Appointment(db.Model):
    __tablename__ = 'appointments'

    id = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    
    appointment_date = db.Column(db.Date, nullable=False, index=True)
    appointment_time = db.Column(db.Time, nullable=False)

    status = db.Column(db.String(50), nullable=False, default='scheduled')
    
    notes = db.Column(db.Text, nullable=True)
    
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    updated_at = db.Column(db.DateTime, server_default=db.func.now(), onupdate=db.func.now())

    user_id = db.Column(UUID(as_uuid=True), db.ForeignKey('users.id'), nullable=False)
    service_id = db.Column(UUID(as_uuid=True), db.ForeignKey('services.id'), nullable=False)
    branch_id = db.Column(UUID(as_uuid=True), db.ForeignKey('branches.id'), nullable=False)

    user = db.relationship('User', backref='appointments')
    service = db.relationship('Service', backref='appointments')
    branch = db.relationship('Branch', backref='appointments')

    def __repr__(self):
        return f'<Appointment {self.id} on {self.appointment_date} at {self.appointment_time}>'
