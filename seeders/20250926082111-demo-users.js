'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Users', [
      {
        firstName: 'kiki',
        email: 'kiki@test.com',
        password: '12345',
        phoneNumber: 123456789,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        firstName: 'David',
        email: 'david@mm.com',
        password: 'david123',
        phoneNumber: 987654321,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        firstName: 'Dwayne',
        email: 'dwayne@mm.com',
        password: 'dwayne123',
        phoneNumber: 987654321,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        firstName: 'Aron',
        email: 'aron@mm.com',
        password: 'aron123',
        phoneNumber: 912345656,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        firstName: 'Elvis',
        email: 'elvis@mm.com',
        password: 'elvis123',
        phoneNumber: 345654309,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        firstName: 'bruh',
        email: 'bruh@mm.com',
        password: 'bruh123',
        phoneNumber: 278907653,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    // this deletes all demo users if you rollback
    await queryInterface.bulkDelete('Users', null, {});
  }
};
