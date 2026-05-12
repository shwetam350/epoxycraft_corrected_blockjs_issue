(() => {
    const settings = window.wc.wcSettings.getSetting('payu_data', {});
    const label =
        window.wp.htmlEntities.decodeEntities(settings.title) ||
        window.wp.i18n.__('PayU CommercePro Plugin', 'payu');

    const Content = () => {
        return window.wp.htmlEntities.decodeEntities(settings.description || '');
    };

    const Block_Gateway = {
        name: 'payubiz',
        label: label,
        content: window.wp.element.createElement(Content, null),
        edit: window.wp.element.createElement(Content, null),
        canMakePayment: () => {
            console.log('Checking canMakePayment for PayU');
            return true;
        },
        ariaLabel: label,
        supports: {
            features: settings.supports,
        },
    };

    window.wc.wcBlocksRegistry.registerPaymentMethod(Block_Gateway);
})();
