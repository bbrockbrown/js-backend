import { databaseClient } from '../config/database.js';
import mysqlProvider from '../providers/mysqlProvider.js';
import postgresProvider from '../providers/postgresProvider.js';

const provider = databaseClient === 'mysql' ? mysqlProvider : postgresProvider;

const donorRepository = {
  getDonors: (opts) => provider.getDonors(opts),
  getById: (id) => provider.getDonorById(id),
  updateDonor: (id, body) => provider.updateDonor(id, body),
  deleteDonor: (id) => provider.deleteDonor(id),
  createDonor: (data) => provider.createDonor(data),
};

export default donorRepository;
