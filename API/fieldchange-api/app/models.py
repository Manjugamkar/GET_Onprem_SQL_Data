# models.py
from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import date

class AccountContactRole(SQLModel, table=True):
    __tablename__ = "Account_Contact_Role__c"  # ensures table name mapping

    Id: Optional[int] = Field(default=None, primary_key=True, index=True)
    Status: str
    StartDate: Optional[date] = None
    EndDate: Optional[date] = None
    IsMostRecent: Optional[bool] = None
    DateFormat: Optional[str] = None
