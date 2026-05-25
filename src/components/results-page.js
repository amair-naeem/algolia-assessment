import algoliasearch from 'algoliasearch';
import instantsearch from 'instantsearch.js';
import { searchBox, hits, pagination, refinementList, configure } from 'instantsearch.js/es/widgets';
import aa from 'search-insights';

import resultHit from '../templates/result-hit';

aa('init', {
  appId: process.env.ALGOLIA_APP_ID,
  apiKey: process.env.ALGOLIA_API_KEY,
  useCookie: true,
});

/**
 * @class ResultsPage
 * @description Instant Search class to display content on main page
 */
class ResultPage {
  constructor() {
    this._registerClient();
    this._registerWidgets();
    this._startSearch();
    this._registerEvents();
  }

  /**
   * @private
   * Handles creating the search client and creating an instance of instant search
   * @return {void}
   */
  _registerClient() {
    this._searchClient = algoliasearch(
      process.env.ALGOLIA_APP_ID,
      process.env.ALGOLIA_API_KEY
    );

    this._searchInstance = instantsearch({
      indexName: process.env.ALGOLIA_INDEX,
      searchClient: this._searchClient,
    });
  }

  /**
   * @private
   * Adds widgets to the Algolia instant search instance
   * @return {void}
   */
  _registerWidgets() {
    this._searchInstance.addWidgets([
      configure({
        clickAnalytics: true,
      }),
      searchBox({
        container: '#searchbox',
      }),
      hits({
        container: '#hits',
        templates: {
          item: resultHit,
        },
      }),
      pagination({
        container: '#pagination',
      }),
      refinementList({
        container: '#brand-facet',
        attribute: 'brand',
      }),
      refinementList({
        container: '#categories-facet',
        attribute: 'categories',
      }),
    ]);
  }

  /**
   * @private
   * Starts instant search after widgets are registered
   * @return {void}
   */
  _startSearch() {
    this._searchInstance.start();
  }

  /**
   * @private
   * Registers Algolia Insights event listeners on the hits container
   * @return {void}
   */
  _registerEvents() {
    document.querySelector('#hits').addEventListener('click', event => {
      const viewBtn = event.target.closest('.js-view-btn');
      if (viewBtn) {
        const hitEl = viewBtn.closest('[data-object-id]');
        aa('clickedObjectIDsAfterSearch', {
          index: process.env.ALGOLIA_INDEX,
          eventName: 'Product Viewed',
          queryID: hitEl.dataset.queryId,
          objectIDs: [hitEl.dataset.objectId],
          positions: [parseInt(hitEl.dataset.position, 10)],
        });
      }

      const cartBtn = event.target.closest('.js-cart-btn');
      if (cartBtn) {
        const hitEl = cartBtn.closest('[data-object-id]');
        aa('convertedObjectIDsAfterSearch', {
          index: process.env.ALGOLIA_INDEX,
          eventName: 'Added to Cart',
          queryID: hitEl.dataset.queryId,
          objectIDs: [hitEl.dataset.objectId],
        });
      }
    });
  }
}

export default ResultPage;
