import { apiCall } from '../helpers/apicall/apiCall';

const newsletterApi = {
  /**
   * Footer newsletter signup. The backend stores the subscriber and, when a
   * Brevo key is configured, syncs them to the Brevo contact list.
   */
  subscribe: ({ email, setLoading, onSuccess, onError } = {}) =>
    apiCall.post({
      route: '/newsletter/subscribe',
      payload: { email, source: 'footer' },
      setLoading,
      onSuccess,
      onError,
    }),
};

export default newsletterApi;
