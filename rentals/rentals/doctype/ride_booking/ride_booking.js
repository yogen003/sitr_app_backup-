// Copyright (c) 2025, CMO and contributors
// For license information, please see license.txt

// in this script we calculate total amount on the basis of distance and rate 
frappe.ui.form.on("Ride Booking", {
	refresh(frm) {

	},
    rate(frm){
        frm.trigger("update_total_amount")
    },
    // function for calculate total amount 
    update_total_amount(frm){
        let total_dis = 0
        for (let item of frm.doc.items){
            total_dis += item.distance || 0 ;
        }
        const amount = (frm.doc.rate || 0) * total_dis // frm.doc.rate is used for access current form 
        frm.set_value("total_amount", amount)
    }
});

frappe.ui.form.on('Ride Booking Item', {
	refresh(frm) {
		// your code here
	},
    distance(frm, cdt, cdn){ // if distance changes it reflect the entire code
        // console.log(cdt, cdn); // show the child doctype(cdt) and child name(cdn)(Primary key ID Name) 
        // my_child = frappe.get_doc(cdt, cdn); // access the child table (cdt, cdn) argument is required
        // console.log("wwwwwwwwwwwww",my_child);
        // frappe.model.set_value(cdt, cdn, "source", "Updated Source") // if set on child table value
        frm.trigger("update_total_amount")
    },
    items_remove(frm, cdt, cdn){
        frm.trigger("update_total_amount")
    },
    items_add(frm, cdt, cdn){
        frm.trigger("update_total_amount")
    }
})