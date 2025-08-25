
import frappe

def execute(filters=None):
    columns = [
        {"label": "Brand Name", "fieldname": "brand_name", "fieldtype": "Data"},
        {"label": "Car Years", "fieldname": "car_years", "fieldtype": "Data"},
        {"label": "MKHR", "fieldname": "mkhr", "fieldtype": "Float"},
        {"label": "Car Available or Not", "fieldname": "car_available_or_not", "fieldtype": "Select", "options": "\nAvailable\nUnavailable"},
        {"label": "Car Series", "fieldname": "car_series", "fieldtype": "Data"},
        {"label": "Price", "fieldname": "price", "fieldtype": "Currency"}
    ]

    data = data_get(filters)

    # Build chart data (Example: Price by Brand Name)
    labels = [d["brand_name"] for d in data]
    prices = [d["price"] for d in data]
    years = [d["car_years"] for d in data]

    chart = {
        "data": {
            "labels": labels,
            "ylabels": years,
            "datasets": [
                {
                    "name": "Price",
                    "values": prices
                }
            ]
        },
        "type": "bar",      # chart type: bar, line, pie, percentage
        "height": 300
    }

    return columns, data, None, chart


def data_get(filters=None):
    conditions = ["1=1"]
    
    if filters:
        if filters.get("brand_name"):
            conditions.append(f"brand_name LIKE '%{filters['brand_name']}%'")
        if filters.get("car_years"):
            conditions.append(f"car_years LIKE '%{filters['car_years']}%'")
        if filters.get("mkhr"):
            conditions.append(f"mkhr LIKE '%{filters['mkhr']}%'")
        if filters.get("car_available_or_not"):
            conditions.append(f"car_available_or_not = '{filters['car_available_or_not']}'")
        if filters.get("car_series"):
            conditions.append(f"car_series LIKE '%{filters['car_series']}%'")
        if filters.get("price"):
            conditions.append(f"price LIKE '%{filters['price']}%'")

    condition_str = " AND ".join(conditions)

    data = frappe.db.sql(f"""
        SELECT brand_name, car_years, mkhr, car_available_or_not, car_series, price
        FROM `tabCars List On Me`
        WHERE {condition_str}
    """, as_dict=True)

    return data









# import frappe

# def execute(filters=None):
#     col = [
#         {
#             "label": "Brand Name",
#             "fieldname": "brand_name",
#             "fieldtype": "Data"
#         },
#         {
#             "label": "Car Years",
#             "fieldname": "car_years",
#             "fieldtype": "Data"
#         },
#         {
#             "label": "MKHR",
#             "fieldname": "mkhr",
#             "fieldtype": "Float"
#         },
#         {
#             "label": "Car Available or Not",
#             "fieldname": "car_available_or_not",
#             "fieldtype": "Select",
#             "options": "\nAvailable\nUnavailable"
#         },
#         {
#             "label": "Car Series",
#             "fieldname": "car_series",
#             "fieldtype": "Data"
#         },
#         {
#             "label": "Price",
#             "fieldname": "price",
#             "fieldtype": "Currency"
#         }
#     ]

#     data = data_get(filters)
#     return col, data


# import frappe

# def data_get(filters=None):
#     # Build conditions
#     conditions = ["1=1"]
    
#     if filters:
#         if filters.get("brand_name"):
#             conditions.append(f"brand_name LIKE '%{filters['brand_name']}%'")
#         if filters.get("car_years"):
#             conditions.append(f"car_years LIKE '%{filters['car_years']}%'")
#         if filters.get("mkhr"):
#             conditions.append(f"mkhr LIKE '%{filters['mkhr']}%'")
#         if filters.get("car_available_or_not"):
#             conditions.append(f"car_available_or_not = '{filters['car_available_or_not']}'")
#         if filters.get("car_series"):
#             conditions.append(f"car_series LIKE '%{filters['car_series']}%'")
#         if filters.get("price"):
#             conditions.append(f"price LIKE '%{filters['price']}%'")

#     # Join all conditions with AND
#     condition_str = " AND ".join(conditions)

#     # Execute query
#     data = frappe.db.sql(f"""
#         SELECT brand_name, car_years, mkhr, car_available_or_not, car_series, price
#         FROM `tabCars List On Me`
#         WHERE {condition_str}
#     """, as_dict=True)

#     return data



    # This function is a placeholder for fetching data.
    # In a real application, you would replace this with actual data retrieval logic.
    
    # Example data structure

#     data = [
#         {
#             "brand_name": "Toyota",
#             "car_years": "2020",
#             "mkhr": 145.5,
#             "car_available_or_not": "Available",
#             "car_series": "Corolla",
#             "price": 1500000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         },
#         {
#             "brand_name": "Ford",
#             "car_years": "2022",
#             "mkhr": 160.3,
#             "car_available_or_not": "Unavailable",
#             "car_series": "Figo",
#             "price": 1200000
#         }
#     ]

#     return columns, data



# # def execute(filters=None):
# # 	columns=[
# # 		{
# # 			"label": "brand name",
# # 			"fieldname": "brand_name",
# # 			"fieldtype": "Data"
# # 		},
# #   {
# # 	  "label": "car years",
# # 	  "fieldname": "car_years",
# # 	  "fieldtype": "Data"
# #   },
# #   {
# # 	  "label": "mkhr",
# # 	  "fieldname": "mkhr",
# # 	  "fieldtype": "Float"
# #   },
# #   {
# # 	  "label": "car_available_or_not",
# # 	  "fieldname": "car_available_or_not",
# # 	  "fieldtype": "Select",
# # 	  "options": ['Available''Unavailable']
# #   },
# #   {
# # 	  "label": "car_series",
# # 	  "fieldname": "car_series",
# # 	  "fieldtype": "Data'"
# #   },
# #   {
# # 	  "label": "price",
# # 	  "fieldname": "car_expense",
# # 	  "fieldtype": "Currency"
# #   }
  
# # 	]
# # 	data=[]
# # 	return columns, data
