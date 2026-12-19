import { defineScenario, tid } from '../support/e2e';
import { alice, maria } from '../support/phones';

// Anchorage: about 420 km from Fairbanks, so outside every market.
const anchorage = { latitude: 61.2181, longitude: -149.9003 };

export default defineScenario('refuses pickups outside every market, unless a default market is set', () => {
  cy.resetDispatch({ rates: 'real' });
  cy.openPhones([
    { ...alice, location: anchorage },
    { ...maria, location: anchorage },
  ]);

  cy.phone('alice').find(tid('where-to')).click();
  cy.phone('alice').find(tid('destination-input')).type('ferry');
  cy.phone('alice').contains('Ferry Building').click();
  cy.phone('alice').find(tid('outside-markets')).should('contain.text', 'Rides aren’t available here yet');
  cy.phone('alice').find(tid('price-x')).should('not.exist');
  cy.phone('alice').find(tid('confirm-ride')).should('not.exist');
  cy.dispatchState().its('rides').should('have.length', 0);

  // With a default market (as for development), the same pickup gets its prices.
  cy.resetDispatch({ pricing: { defaultMarket: 'sf' } });
  cy.openPhones([
    { ...alice, location: anchorage },
    { ...maria, location: anchorage },
  ]);
  cy.requestRide('alice', 'ferry', 'Ferry Building');
  cy.phone('maria').find(tid('offer-price')).should('have.text', '$8.80');
  cy.waitForDispatch((s) => s.rides[0]?.quotedFare === 11, 'ride quoted at the sf test card');
});
