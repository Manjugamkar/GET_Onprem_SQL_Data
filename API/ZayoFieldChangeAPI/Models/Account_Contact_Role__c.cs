using System;
using System.Collections.Generic;

namespace ZayoFieldChangeAPI.Models;

public partial class Account_Contact_Role__c
{
    public int Id { get; set; }
    public string Status { get; set; } = null!;
    public DateOnly? StartDate { get; set; }
    public DateOnly? EndDate { get; set; }
    public bool? IsMostRecent { get; set; }
    public string? DateFormat { get; set; }
}
