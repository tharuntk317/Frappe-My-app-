frappe.pages['internal_name'].on_page_load = function(wrapper) {
	var page = frappe.ui.make_app_page({
		parent: wrapper,
		title: ' Display name',
		single_column: true
	});
}