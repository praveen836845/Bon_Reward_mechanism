"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const User_1 = require("@/models/User");
const logger_1 = require("@/utils/logger");
class UserRepository {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
    }
    async create(userData) {
        try {
            const user = new User_1.User(userData);
            const savedUser = await user.save();
            this.logger.info(`User created: ${savedUser.email}`);
            return savedUser.toObject();
        }
        catch (error) {
            this.logger.error('Error creating user:', error);
            throw new Error('Failed to create user');
        }
    }
    async findById(id) {
        try {
            const user = await User_1.User.findById(id).lean();
            return user;
        }
        catch (error) {
            this.logger.error('Error finding user by ID:', error);
            throw new Error('Failed to find user');
        }
    }
    async findByEmail(email) {
        try {
            const user = await User_1.User.findOne({ email }).lean();
            return user;
        }
        catch (error) {
            this.logger.error('Error finding user by email:', error);
            throw new Error('Failed to find user');
        }
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=UserRepository.js.map