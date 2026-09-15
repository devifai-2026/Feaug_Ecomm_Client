import { apiCall } from '../helpers/apicall/apiCall';

const settingsApi = {
  /**
   * Public store settings (GST rate, shipping charges, free-shipping threshold).
   * Admin edits these under Settings; the storefront must read them rather than
   * hardcode copies, or the two drift apart.
   */
  getPublicSettings: ({ setLoading, onSuccess, onError } = {}) =>
    apiCall.get({
      route: '/settings',
      setLoading,
      onSuccess,
      onError,
    }),
};

export default settingsApi;
