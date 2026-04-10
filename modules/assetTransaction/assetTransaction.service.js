const sequelize = require('../../config/database');
const db = require('../../models');

const Asset = db.Asset;
const AssetTransaction = db.AssetTransaction;

exports.issueAsset = async (data) => {

    const t = await sequelize.transaction();

    try {
        const { asset_id, employee_id, remarks } = data;

        const asset = await Asset.findByPk(asset_id, { transaction: t });

        if (!asset) {
            throw new Error('Asset not found');
        }

        if (asset.status !== 'in_stock') {
            throw new Error('Asset is not available');
        }

        await asset.update({
            status: 'issued',
            current_holder_id: employee_id
        }, { transaction: t });

        await AssetTransaction.create({
            asset_id,
            employee_id,
            transaction_type: 'issue',
            remarks
        }, { transaction: t });

        await t.commit();

        return { message: 'Asset issued successfully' };

    } catch (err) {
        await t.rollback();
        throw err;
    }
};

exports.returnAsset = async (data) => {

    const t = await sequelize.transaction();

    try {
        const { asset_id, remarks } = data;

        const asset = await Asset.findByPk(asset_id, { transaction: t });

        if (!asset) {
            throw new Error('Asset not found');
        }

        //  prevent wrong return
        if (asset.status !== 'issued') {
            throw new Error('Asset is not issued');
        }

        const employee_id = asset.current_holder_id;

        // update asset
        await asset.update({
            status: 'in_stock',
            current_holder_id: null
        }, { transaction: t });

        // transaction entry
        await AssetTransaction.create({
            asset_id,
            employee_id,
            transaction_type: 'return',
            remarks
        }, { transaction: t });

        await t.commit();

        return { message: 'Asset returned successfully' };

    } catch (err) {
        await t.rollback();
        throw err;
    }
};

exports.scrapAsset = async ({ asset_id, remarks }) => {

    const { Asset, AssetTransaction } = require("../../models");

    const asset = await Asset.findByPk(asset_id);

    if (!asset) {
        throw new Error("Asset not found");
    }

    if (asset.status === 'scrap') {
        throw new Error("Asset already scrapped");
    }

    // Update asset
    await asset.update({
        status: 'scrap',
        current_holder_id: null
    });

    // Add transaction record
    await AssetTransaction.create({
        asset_id: asset_id,
        employee_id: null,
        transaction_type: 'scrap',  
        remarks: remarks || 'Scrapped',
        transaction_date: new Date()
    });

    return true;
};

exports.getAssetHistory = async (asset_id) => {

    const { AssetTransaction, Employee } = require("../../models");

    const history = await AssetTransaction.findAll({
        where: { asset_id },
        include: [
            {
                model: Employee,
                attributes: ['first_name', 'last_name']
            }
        ],
        order: [['transaction_date', 'ASC']]
    });

    return history;
};