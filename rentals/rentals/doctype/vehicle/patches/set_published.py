import frappe

def execute():
    vehicle = frappe.db.get_all("Vehicle", pluck='name')
    for v in vehicle:
        vehicle = frappe.get_doc('Vehicle', v) # get all the class method of Vehicle DocType
        vehicle.set_published()
        vehicle.save()

    frappe.db.commit()