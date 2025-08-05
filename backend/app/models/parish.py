import uuid
from .. import db

class Parish(db.Model):
    __tablename__ = 'parishes'

    id = db.Column(db.UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = db.Column(db.String(100), unique=True, nullable=False)
    
    branches = db.relationship('Branch', backref='parish', lazy=True, cascade='all, delete-orphan')

    def __repr__(self):
        return f'<Parish {self.name}>'