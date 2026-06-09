frappe.pages['inventory-planner'] = {
    on_page_load(wrapper) {
        let page = frappe.ui.make_app_page({
            parent: wrapper,
            title: 'Inventory Planner',
            single_column: true
        });

        page.set_primary_action('Test', () => {
            frappe.msgprint('Page Loaded');
        });
    }
};

