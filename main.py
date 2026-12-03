from fastapi import FastAPI, Request, Depends
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from typing import Annotated
from sqlalchemy.ext.asyncio import AsyncSession
from contextlib import asynccontextmanager

from routers import users, section
from database import engine, get_db


@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    await engine.dispose()

app = FastAPI()

app.mount("/static", StaticFiles(directory="frontend/static"), name="static")
templates = Jinja2Templates(directory="frontend")

#routers
app.include_router(users.router, prefix="/user")
app.include_router(section.router, prefix="/section")


@app.get("/")
async def home(request: Request, db: Annotated[AsyncSession, Depends(get_db)]):
    return templates.TemplateResponse(request, "index.html")


@app.get("/login", include_in_schema=False)
async def login_page(request: Request):
    return templates.TemplateResponse(request, "login.html")


@app.get("/register", include_in_schema=False)
async def register_page(request: Request):
    return templates.TemplateResponse(request, "register.html")