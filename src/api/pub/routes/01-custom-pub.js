module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/pubs/affordable',
      handler: 'api::pub.pub.getAffordable', 
      config: {
        auth: false,
      },
    },
  ],
};