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