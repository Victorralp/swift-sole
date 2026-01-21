import { create } from 'zustand';
import { upcomingReleases, newsData, restockData } from '../utils/constants';

const useSwiftSoleStore = create(set => ({
  // State
  releases: upcomingReleases,
  news: newsData,
  restocks: restockData,
  loading: false,
  error: null,

  // Newsletter subscription state
  email: '',
  isSubscribed: false,

  // Actions
  setReleases: releases => set({ releases }),
  setNews: news => set({ news }),
  setRestocks: restocks => set({ restocks }),

  setLoading: loading => set({ loading }),
  setError: error => set({ error }),

  // Newsletter actions
  setEmail: email => set({ email }),
  subscribeNewsletter: email => {
    set({ email, isSubscribed: true });
    // Here you would typically make an API call to subscribe the email
    console.log('Subscribed:', email);
  },

  // Add restock
  addRestock: restock =>
    set(state => ({
      restocks: [restock, ...state.restocks],
    })),

  // Remove restock
  removeRestock: id =>
    set(state => ({
      restocks: state.restocks.filter(r => r.id !== id),
    })),
}));

export default useSwiftSoleStore;
