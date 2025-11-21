'use strict';

/** @type {import('sequelize-cli').Migration} */
export default  {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('follows', {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            follower_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            followed_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                // This could reference 'users' or 'artists' based on 'followed_type'.
                // Since 'Follow.belongsTo(models.User, {foreignKey: 'followed_id', as: 'followed'});' is used,
                // I will reference the 'users' table, assuming the 'Artist' model is a subtype of 'User'.
                // If 'Artist' is a separate table, you will need to adjust your database schema or relationship logic.
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            followed_type: {
                type: Sequelize.ENUM('viewer', 'artist'),
                allowNull: false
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
    await queryInterface.dropTable('follows');
  }
};
