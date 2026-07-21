'use strict';

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::pub.pub', ({ strapi }) => ({

  async getAffordablePubs(maxPrice = 15, sortBy = 'name') {
    const sortMapping = {
      price: { avgPrice: 'asc'},
      name: {name: 'asc' },
    };

    const sortQuery = sortMapping[sortBy] || sortMapping.name;

    const results = await strapi.entityService.findMany('api::pub.pub', {
      filters: {
        avgPrice: {
          $lte: maxPrice,
        },
      },
      sort: sortQuery,
      populate: '*', 
    });
    
    return results;
  }

}));