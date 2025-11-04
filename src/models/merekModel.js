import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Merek = sequelize.define("Merek", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
    },
},{
    tableName: "merek",
    timesStamps: false,
}
);

export default Merek;