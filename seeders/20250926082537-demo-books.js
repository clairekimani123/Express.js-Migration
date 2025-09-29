'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Books', [
      {
        title: 'Sequelize for Beginners',
        author: 'kiki',
        userId: 1, // link to Claire
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Node.js Mastery',
        author: 'David',
        userId: 2, // link to Alice
        createdAt: new Date(),
        updatedAt: new Date()
      },{
        title: 'Sequelize for Beginners',
        author: 'david',
        userId: 1, // link to Claire
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Sequelize for Beginners',
        author: 'Dwayne',
        userId: 3, // link to Claire
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Sequelize for Beginners',
        author: 'Aron',
        userId: 4, // link to Claire
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Sequelize for Beginners',
        author: 'Elvis',
        userId: 5, // link to Claire
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Books', null, {});
  }
};
