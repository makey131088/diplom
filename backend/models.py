from sqlalchemy import String, Float, Integer
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column
from database import Base

class Product(Base):
    __tablename__ = "products"
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    category: Mapped[str] = mapped_column(String(50), index=True, nullable=False)
    brand: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    title: Mapped[dict] = mapped_column(JSONB, nullable=False)
    price: Mapped[float] = mapped_column(Float, nullable=False)
    image: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[dict] = mapped_column(JSONB, nullable=False)
    specs: Mapped[dict] = mapped_column(JSONB, nullable=False)
    sizes: Mapped[list] = mapped_column(JSONB, nullable=False)
    stock: Mapped[int] = mapped_column(Integer, default=10)
