-- Additive sales-platform tables (intent BD). Does not alter Prospect* tables.

CREATE TABLE `SalesLead` (
    `id` VARCHAR(191) NOT NULL,
    `pipeline` ENUM('DIRECT_CUSTOMER', 'BUSINESS_PARTNER') NOT NULL DEFAULT 'DIRECT_CUSTOMER',
    `entity` ENUM('UK', 'UAE') NOT NULL DEFAULT 'UK',
    `status` ENUM('DISCOVERED', 'RESEARCHING', 'VERIFICATION_REQUIRED', 'QUALIFIED', 'DISQUALIFIED', 'DRAFT_GENERATED', 'PENDING_APPROVAL', 'APPROVED', 'SENT', 'REPLIED', 'INTERESTED', 'NOT_INTERESTED', 'MEETING_SCHEDULED', 'QUOTATION_SENT', 'ORDER_CREATED', 'PAYMENT_RECEIVED', 'CONVERTED', 'FOLLOW_UP_REQUIRED', 'UNSUBSCRIBED', 'SUPPRESSED', 'BOUNCED') NOT NULL DEFAULT 'DISCOVERED',
    `fullName` VARCHAR(255) NULL,
    `jobTitle` VARCHAR(255) NULL,
    `companyName` VARCHAR(255) NULL,
    `companyDomain` VARCHAR(255) NULL,
    `countryCode` VARCHAR(8) NULL,
    `websiteUrl` VARCHAR(500) NULL,
    `linkedinUrl` VARCHAR(500) NULL,
    `linkedinPublicId` VARCHAR(255) NULL,
    `email` VARCHAR(320) NULL,
    `emailNormalized` VARCHAR(320) NULL,
    `emailSource` VARCHAR(120) NULL,
    `emailVerifiedAt` DATETIME(3) NULL,
    `researchSourcesJson` JSON NULL,
    `buyingIntentEvidence` TEXT NULL,
    `contactReason` TEXT NULL,
    `recommendedServiceKey` VARCHAR(120) NULL,
    `outreachEligible` BOOLEAN NOT NULL DEFAULT false,
    `leadScore` INTEGER NOT NULL DEFAULT 0,
    `confidence` INTEGER NOT NULL DEFAULT 0,
    `disqualifyReason` VARCHAR(255) NULL,
    `lastOutboundAt` DATETIME(3) NULL,
    `lastInboundAt` DATETIME(3) NULL,
    `followUpCount` INTEGER NOT NULL DEFAULT 0,
    `nextFollowUpAt` DATETIME(3) NULL,
    `approvedDraftId` VARCHAR(191) NULL,
    `orderId` VARCHAR(191) NULL,
    `idempotencyKey` VARCHAR(64) NULL,
    `createdByUserId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `SalesLead_idempotencyKey_key`(`idempotencyKey`),
    INDEX `SalesLead_pipeline_status_leadScore_idx`(`pipeline`, `status`, `leadScore`),
    INDEX `SalesLead_emailNormalized_idx`(`emailNormalized`),
    INDEX `SalesLead_linkedinPublicId_idx`(`linkedinPublicId`),
    INDEX `SalesLead_companyDomain_idx`(`companyDomain`),
    INDEX `SalesLead_nextFollowUpAt_idx`(`nextFollowUpAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `SalesLeadActivity` (
    `id` VARCHAR(191) NOT NULL,
    `leadId` VARCHAR(191) NOT NULL,
    `kind` VARCHAR(64) NOT NULL,
    `summary` VARCHAR(500) NOT NULL,
    `metaJson` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `SalesLeadActivity_leadId_createdAt_idx`(`leadId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `SalesOutreachDraft` (
    `id` VARCHAR(191) NOT NULL,
    `leadId` VARCHAR(191) NOT NULL,
    `channel` VARCHAR(32) NOT NULL DEFAULT 'email',
    `locale` VARCHAR(8) NOT NULL DEFAULT 'en',
    `subject` VARCHAR(500) NOT NULL,
    `bodyText` TEXT NOT NULL,
    `signatureText` TEXT NOT NULL,
    `complianceFooter` TEXT NOT NULL,
    `qcPassed` BOOLEAN NOT NULL DEFAULT false,
    `qcFailuresJson` JSON NULL,
    `approvedAt` DATETIME(3) NULL,
    `approvedByUserId` VARCHAR(191) NULL,
    `rejectedAt` DATETIME(3) NULL,
    `sentAt` DATETIME(3) NULL,
    `providerMessageId` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `SalesOutreachDraft_leadId_createdAt_idx`(`leadId`, `createdAt`),
    INDEX `SalesOutreachDraft_approvedAt_sentAt_idx`(`approvedAt`, `sentAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

ALTER TABLE `SalesLeadActivity` ADD CONSTRAINT `SalesLeadActivity_leadId_fkey` FOREIGN KEY (`leadId`) REFERENCES `SalesLead`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `SalesOutreachDraft` ADD CONSTRAINT `SalesOutreachDraft_leadId_fkey` FOREIGN KEY (`leadId`) REFERENCES `SalesLead`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
