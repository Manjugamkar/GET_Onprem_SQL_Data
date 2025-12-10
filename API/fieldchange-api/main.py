# main.py
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional, List
from datetime import date
from app.models import AccountContactRole
from app.database import create_db_and_tables, get_session

from sqlmodel import select

app = FastAPI(title="FieldChange API", version="v1")

# CORS origins (update with your actual SharePoint hosts)
origins = [
    "https://powerede.sharepoint.com",
    "https://localhost:4321",
    "https://gamkar144.sharepoint.com",
    "https://exultpoc.sharepoint.com"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    # Create tables if not exist (optional)
    create_db_and_tables()

@app.get("/api/fieldchange/search", response_model=List[AccountContactRole])
def search(
    tableName: Optional[str] = Query("Account_Contact_Role__c"),
    startDate: Optional[date] = Query(None),
    endDate: Optional[date] = Query(None),
    mostRecentOnly: Optional[bool] = Query(False),
    dateFormat: Optional[str] = Query(None),
    ids: Optional[str] = Query(None),
):
    # Validate table name to avoid arbitrary access
    if not tableName or tableName.lower() != "account_contact_role__c":
        raise HTTPException(status_code=400, detail="Invalid table name.")

    with get_session() as session:
        stmt = select(AccountContactRole)

        # Exact match for StartDate
        if startDate is not None:
            stmt = stmt.where(AccountContactRole.StartDate == startDate)

        # Exact match for EndDate
        if endDate is not None:
            stmt = stmt.where(AccountContactRole.EndDate == endDate)

        # Most recent only
        if mostRecentOnly:
            stmt = stmt.where(AccountContactRole.IsMostRecent == True)

        # DateFormat exact match
        if dateFormat:
            stmt = stmt.where(AccountContactRole.DateFormat == dateFormat)

        # IDs filter (comma-separated)
        if ids:
            try:
                id_list = [int(part.strip()) for part in ids.split(",") if part.strip()]
                if id_list:
                    stmt = stmt.where(AccountContactRole.Id.in_(id_list))
            except ValueError:
                raise HTTPException(status_code=400, detail="ids must be comma-separated integers.")

        results = session.exec(stmt).all()

        if not results:
            raise HTTPException(status_code=404, detail="No records found matching the criteria.")

        return results
