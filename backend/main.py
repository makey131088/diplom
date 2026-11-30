from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select
from database import get_db
from models import Product

app = FastAPI(title="Snowboard Shop API")

app.add_middleware (
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/products")
def get_products(category: str | None = None, db: Session = Depends(get_db)):
    query = select(Product).order_by(Product.id)
    if category:
        query = query.where(Product.category == category)
    return db.scalars(query).all()


@app.get("/products/{product_id}")
def get_product_by_id(product_id: int, db: Session = Depends(get_db)):
    product = db.scalar(select(Product).where(Product.id == product_id))
    
    if not product:
        raise HTTPException(status_code=404, detail="Товар не найден")
    return product