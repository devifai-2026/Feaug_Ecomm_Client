import { apiCall } from '../helpers/apicall/apiCall';

const categoryApi = {
    // Get all active categories
    getAllCategories: ({ params, setLoading, onSuccess, onError } = {}) =>
        apiCall.get({
            route: '/categories',
            params,
            setLoading,
            onSuccess,
            onError,
        }),

    // Kept for backwards compatibility with existing callers. The storefront
    // reads categories from the public endpoint — /admin/categories is
    // admin-only and will 401 from here.
    getAdminCategories: ({ params, setLoading, onSuccess, onError } = {}) =>
        apiCall.get({
            route: '/categories',
            params,
            setLoading,
            onSuccess,
            onError,
        }),

    // Get category by slug (also accepts an id)
    getCategoryBySlug: ({ slug, setLoading, onSuccess, onError }) =>
        apiCall.get({
            route: `/categories/${slug}`,
            setLoading,
            onSuccess,
            onError,
        }),

    // Get subcategories for a category
    getSubcategories: ({ categoryId, setLoading, onSuccess, onError }) =>
        apiCall.get({
            route: `/categories/${categoryId}/subcategories`,
            setLoading,
            onSuccess,
            onError,
        }),

    // Get all subcategories
    getAllSubcategories: ({ params, setLoading, onSuccess, onError } = {}) =>
        apiCall.get({
            route: '/subcategories',
            params,
            setLoading,
            onSuccess,
            onError,
        }),
};

export default categoryApi;
