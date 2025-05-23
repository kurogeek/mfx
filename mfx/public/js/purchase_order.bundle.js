frappe.ui.form.on('Purchase Order', {
  refresh: function(frm) {
    frm.trigger("add_update_project_button")
  },
  add_update_project_button: function(frm) {
    frm.add_custom_button(
      __("Update Project"),
      () => {
        var dialog = new frappe.ui.Dialog({
          title: __("Update Project"),
          fields: [
            {
              label: "Select your project",
              fieldname: "project",
              fieldtype: "Link",
              options: "Project",
              reqd: 1,
              get_query: () => {
                return {
                  filters: [
                    ["Project", "company", "=", frm.doc.company],
                  ],
                };
              },
            }
          ],
          primary_action: () => {
            const data = dialog.get_values();
            frappe.call({
              method: "mfx.mfx.apis.utils.update_project",
              args: {
                docname: frm.doc.name,
                doctype: frm.doc.doctype,
                project: data.project,
              },
              error: (r) => {
                dialog.hide()
              },
              callback: (r) => {
                if (r.message === "success") {
                  dialog.hide()
                  frm.reload_doc()
                  frappe.show_alert({
                    message: "Project updated!",
                    indicator: "green"
                  })
                }
              },
            })
            dialog.get_primary_btn().prop('disabled', true);
            dialog.set_message("Processing, please wait...")
          },
          primary_action_label: "Submit",
        });
        dialog.show();
      }
    )
  },
});
