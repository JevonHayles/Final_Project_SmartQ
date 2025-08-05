import uuid
from .. import db
from .branch import branch_services
from sqlalchemy.dialects.postgresql import UUID

class Service(db.Model):
    __tablename__ = 'services'

    id = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=True)
    duration_minutes = db.Column(db.Integer, nullable=False)
    price = db.Column(db.Numeric(10, 2), nullable=True)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now())
    
    branches = db.relationship(
        'Branch',
        secondary=branch_services,
        lazy='subquery',
        back_populates='services'
    )

    def __repr__(self):
        return f'<Service {self.name}>'
