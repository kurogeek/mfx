import frappe

@frappe.whitelist()
def update_project(docname, doctype, project):
    frappe.db.set_value(doctype, docname, "project", project)
    frappe.db.commit()
    return "success"