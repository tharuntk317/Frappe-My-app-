frappe.query_reports["Car Income Statue"] = {
    "filters": [
        {
            "label": "Brand Name",
            "fieldname": "brand_name",
            "fieldtype": "Data"
        },
        {
            "label": "Car Years",
            "fieldname": "car_years",
            "fieldtype": "Data"
        },
        {
            "label": "MKHR",
            "fieldname": "mkhr",
            "fieldtype": "Float"
        },
        {
            "label": "Car Available or Not",
            "fieldname": "car_available_or_not",
            "fieldtype": "Select",
            "options": "\nAvailable\nUnavailable"  // corrected format
        },
        {
            "label": "Car Series",
            "fieldname": "car_series",
            "fieldtype": "Data"
        },
        {
            "label": "Price",
            "fieldname": "price",
            "fieldtype": "Currency"
        }
    ]
};
