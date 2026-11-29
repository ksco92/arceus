#!/usr/bin/env node
import {
    App,
} from 'aws-cdk-lib';

import {
    ArceusStack,
} from '../lib/arceus-stack';
import {
    IcebergDmlStack,
} from '../lib/iceberg-dml-stack';
import {
    IcebergEvolutionStack,
} from '../lib/iceberg-evolution-stack';
import {
    IcebergV3EvolutionStack,
} from '../lib/iceberg-v3-evolution-stack';
import {
    IcebergSurfaceStack,
} from '../lib/iceberg-surface-stack';
import {
    IcebergSparkSmokeStack,
} from '../lib/iceberg-spark-smoke-stack';
import {
    IcebergV3DmlStack,
} from '../lib/iceberg-v3-dml-stack';

const account = process.env.CDK_DEFAULT_ACCOUNT;
const region = process.env.CDK_DEFAULT_REGION;
const principalArn = process.env.PRINCIPAL_ARN;
if (!account || !region) {
    throw new Error(
        'CDK_DEFAULT_ACCOUNT and CDK_DEFAULT_REGION must both be set. '
        + 'Run `aws sts get-caller-identity` and `aws configure get region` to confirm; '
        + 'cdk normally populates these from the active AWS profile.',
    );
}
if (!principalArn) {
    throw new Error(
        'PRINCIPAL_ARN must be set to the ARN of an existing IAM principal in this account '
        + '(user, role, or federated identity). That principal is granted Lake Formation admin '
        + '+ per-table SELECT/INSERT/DELETE on the demo Iceberg tables; without it the deploy '
        + 'fails when the LF principal reference cannot be resolved.',
    );
}
const env = {
    account,
    region,
};

const app = new App();

new ArceusStack(app, 'ArceusStack', {
    env,
    principalArn,
});

new IcebergEvolutionStack(app, 'IcebergEvolutionStack', {
    env,
    /// Imports the demo lake's bucket + database created by ArceusStack
    /// — see the stack itself for the construction. Splitting the
    /// imports across two files would just add a noise stack to
    /// `cdk ls` for zero CFN-side gain.
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});

new IcebergDmlStack(app, 'IcebergDmlStack', {
    env,
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});

new IcebergSurfaceStack(app, 'IcebergSurfaceStack', {
    env,
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});

new IcebergSparkSmokeStack(app, 'IcebergSparkSmokeStack', {
    env,
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});

new IcebergV3EvolutionStack(app, 'IcebergV3EvolutionStack', {
    env,
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});

new IcebergV3DmlStack(app, 'IcebergV3DmlStack', {
    env,
    importedDataLakeBucketName: `data-lake-bucket-${account}`,
    importedDatabaseName: 'sample_database',
    principalArn,
});
