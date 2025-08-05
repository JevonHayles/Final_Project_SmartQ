import uuid
from .. import db
from sqlalchemy.dialects.postgresql import UUID

class QueueItem(db.Model):
    __tablename__ = 'queue_items'

    id = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    
    appointment_id = db.Column(UUID(as_uuid=True), db.ForeignKey('appointments.id'), nullable=True)
    
    ticket_number = db.Column(db.String(20), nullable=False)
    customer_name = db.Column(db.String(200), nullable=False)
    service_name = db.Column(db.String(200), nullable=False)
    
    status = db.Column(db.String(50), nullable=False, default='waiting')
    
    is_walk_in = db.Column(db.Boolean, default=False)
    
    served_by_staff_id = db.Column(UUID(as_uuid=True), db.ForeignKey('users.id'), nullable=True)
    
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    updated_at = db.Column(db.DateTime, server_default=db.func.now(), onupdate=db.func.now())

    appointment = db.relationship('Appointment', backref='queue_item', uselist=False)

    def __repr__(self):
        return f'<QueueItem {self.ticket_number} for {self.customer_name}>'
