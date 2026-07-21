'use strict';

const { filter } = require('../../../../config/middlewares');

/**
 * pub controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::pub.pub', ({ strapi }) => ({

    async find(ctx) {
        let result  = await strapi.entityService.findMany('api::pub.pub', {populate: '*'});
        return result
    },

  async getAffordable(ctx) {
    const { maxPrice } = ctx.query;
    
    const {numericPrice, sortBy} = ctx.query;

    const results = await strapi
      .service('api::pub.pub')
      .getAffordablePubs(maxPrice, sortBy);

    ctx.body = results;
  }
      
}));