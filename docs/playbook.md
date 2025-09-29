# Test Automation Framework Architecture

## Overview

This document outlines the refactored test automation framework architecture for the Beunghar project. The framework has been restructured to improve maintainability, reusability, and organization by separating concerns into domain-specific modules.

## Architecture Structure

```
tests/
├── api/                          # API-specific test modules
│   └── domain/                     # domain domain
│       ├── index.ts              # Domain exports
│       ├── domain.interface.ts     # domain interfaces and types
│       ├── domain.data.ts          # domain data generation (using faker)
│       ├── domain.client.ts        # domain API client
│       └── domain.helpers.ts       # domain test helpers
│       └── domain.spec.ts          # domain test specs
├── utils/                        # Shared utilities
│   ├── api/                      # API-specific utilities
│   │   ├── index.ts              # API utils exports
│   │   └── base-client.ts        # Base API client
│   └── web/                      # Web-specific utilities
│       └── index.ts              # Web utils exports (placeholder)
└── specs/                        # Test specifications
    └── api/
        └── create-domain.spec.ts   # domain creation tests
```

## Key Components

### 1. Domain-Based Organization (`/tests/api/domain/`)

Each domain (currently only `domain`) contains:

-   **`domain.interface.ts`**: All TypeScript interfaces and types related to domains
-   **`domain.data.ts`**: Data generation using faker library
-   **`domain.client.ts`**: domain-specific API client
-   **`domain.helpers.ts`**: domain-specific test helpers
-   **`index.ts`**: Centralized exports for the domain domain

### 2. Shared Utilities (`/tests/utils/`)

#### API Utils (`/tests/utils/api/`)

-   **`base-client.ts`**: Base API client with common functionality

#### Web Utils (`/tests/utils/web/`)

-   Placeholder for web-specific utilities (future expansion)

## Benefits of This Architecture

### 1. **Separation of Concerns**

-   Domain logic is isolated in respective folders
-   API and web utilities are separated
-   Test data generation is centralized per domain

### 2. **Reusability**

-   Domain modules can be imported across different test files
-   Base client provides common API functionality
-   Data generators can be used in multiple test scenarios

### 3. **Maintainability**

-   Changes to domain-related functionality are contained within the domain domain
-   Interface changes only require updates in one location
-   Clear dependency structure

### 4. **Scalability**

-   Easy to add new domains (e.g., `/tests/api/product/`, `/tests/api/order/`)
-   Web testing utilities can be added to `/tests/utils/web/`
-   Domain-specific helpers can be extended independently

## Usage Examples

### Creating a domain Test

```typescript
import { test, expect } from '@playwright/test';
import { domainApiClient, domainDataGenerator, domainTestHelpers } from '../../api/domain';

test('should create domain successfully', async ({ request }) => {
	const domainClient = new domainApiClient(request);
	const domainData = domainDataGenerator.generateValiddomain();

	const response = await domainClient.createdomain(domainData);
	const domain = await domainTestHelpers.assertSuccessfuldomainCreation(response, domainData);

	expect(domain.email).toBe(domainData.email);
});
```

## Migration Guide

When updating existing tests to use the new architecture:

1. **Update imports**: Replace old utility imports with domain-specific imports
2. **Use new data generators**: Replace custom data generation with `domainDataGenerator`
3. **Use domain clients**: Replace generic API calls with `domainApiClient` methods
4. **Use domain helpers**: Replace generic assertions with `domainTestHelpers` methods

---

_Last updated: December 2024_
_Version: 1.0_
