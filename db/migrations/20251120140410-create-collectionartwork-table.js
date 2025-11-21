'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('collection_artwork', {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            artwork_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'artworks',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            collection_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'collections',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            created_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.fn('NOW')
            },
            updated_at: {
                allowNull: false,
                type: Sequelize.DATE,
                defaultValue: Sequelize.fn('NOW')
            }
        });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('collection_artwork');
  }
};
