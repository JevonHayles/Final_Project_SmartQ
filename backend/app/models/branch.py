import uuid
from .. import db
from sqlalchemy.dialects.postgresql import UUID

branch_services = db.Table('branch_services',
    db.Column('branch_id', UUID(as_uuid=True), db.ForeignKey('branches.id'), primary_key=True),
    db.Column('service_id', UUID(as_uuid=True), db.ForeignKey('services.id'), primary_key=True)
)

class Branch(db.Model):
    __tablename__ = 'branches'

    id = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = db.Column(db.String(200), nullable=False)
    address = db.Column(db.Text, nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    parish_id = db.Column(UUID(as_uuid=True), db.ForeignKey('parishes.id'), nullable=False)
    
    services = db.relationship(
        'Service',
        secondary=branch_services,
        lazy='subquery',
        back_populates='branches'
    )

    def __repr__(self):
        return f'<Branch {self.name}>'
