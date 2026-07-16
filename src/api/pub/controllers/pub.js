'use strict';



const { filter } = require('../../../../config/middlewares');




const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::pub.pub', ({ strapi }) => ({

  async find(ctx) {
    let result = await strapi.entityService.findMany('api::pub.pub',);
    return result;
  },

  async getAffordable(ctx) {
    const { maxPrice } = ctx.query;
    
    const numericPrice = maxPrice ? parseFloat(maxPrice) : undefined;

    const results = await strapi
      .service('api::pub.pub')
      .getAffordablePubs(numericPrice);

    return results;
  }
      
}));