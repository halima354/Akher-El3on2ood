import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../connection.js';
import CategoryModel from './Category.model.js';

class productModel extends Model {}

productModel.init({
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    code: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
    },
    type: {
    type: DataTypes.STRING,
    allowNull: false
    },
    base_price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    final_price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    discountPercentage: {
    type: DataTypes.FLOAT,
    defaultValue: 0
    },
    attachments: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    Product_size: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    color: {
        type: DataTypes.JSON,
        defaultValue: []
    },
    isAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
}, {
    sequelize,
    modelName: 'Product',
    timestamps: true
});

productModel.belongsTo(CategoryModel, {
    foreignKey: 'categoryId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
CategoryModel.hasMany(productModel, {
    foreignKey: 'categoryId',
})
export default productModel;




