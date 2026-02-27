// Jellyfish API client for Node.js
import yaml from 'js-yaml';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get version from package.json
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageJson = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));
const __version__ = packageJson.version;

// Get API token from environment variable
const API_TOKEN = process.env.JELLYFISH_API_TOKEN || "test_token_for_local_testing";

// Get schema URL from API base URL
const API_BASE_URL = "https://app.jellyfish.co";
const SCHEMA_URL = `${API_BASE_URL}/endpoints/export/v0/schema`;
let apiSchema = null; // Store API schema globally

// Get headers for API requests
const HEADERS = {
    "Authorization": `Token ${API_TOKEN}`,
    "User-Agent": `jellyfish-mcp/${__version__} (Node.js)`
};

// Function to fetch and process the schema
async function fetch_schema() {
    try {
        const response = await fetch(SCHEMA_URL, { headers: HEADERS });

        if (response.ok) {
            const responseText = await response.text();
            apiSchema = yaml.load(responseText);
            return true;
        } else {
            return false;
        }
    } catch (error) {
        return false;
    }
}


// --- SCHEMA ---
export async function api_get_api_schema() {
    if (apiSchema === null) {
        const success = await fetch_schema();
        if (!success) {
            return { error: "Failed to fetch API schema" };
        }
    }
    return apiSchema;
}

// --- ALLOCATIONS ---
export async function api_allocations_by_person(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-person", params);
}

export async function api_allocations_by_team(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-team", params);
}

export async function api_allocations_by_investment_category(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-investment-category", params);
}

export async function api_allocations_by_investment_category_person(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-investment-category-person", params);
}

export async function api_allocations_by_investment_category_team(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-investment-category-team", params);
}

export async function api_allocations_by_work_category(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-work-category", params);
}

export async function api_allocations_by_work_category_person(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-work-category-person", params);
}

export async function api_allocations_by_work_category_team(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/by-work-category-team", params);
}

export async function api_allocations_filter_fields(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/filter-fields", params);
}

export async function api_allocations_summary_by_investment_category(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/summary-by-investment-category", params);
}

export async function api_allocations_summary_by_work_category(params) {
    return await call_api_endpoint("/endpoints/export/v0/allocations/summary-by-work-category", params);
}

// --- DELIVERY ---
export async function api_deliverable_details(params) {
    return await call_api_endpoint("/endpoints/export/v0/delivery/deliverable-details", params);
}

export async function api_deliverable_scope_and_effort_history(params) {
    return await call_api_endpoint("/endpoints/export/v0/delivery/deliverable-scope-and-effort-history", params);
}

export async function api_work_categories(params) {
    return await call_api_endpoint("/endpoints/export/v0/delivery/work-categories", params);
}

export async function api_work_category_contents(params) {
    return await call_api_endpoint("/endpoints/export/v0/delivery/work-category-contents", params);
}

// --- DEVEX ---
export async function api_devex_insights_by_team(params) {
    return await call_api_endpoint("/endpoints/export/v0/devex/insights-by-team", params);
}

// --- METRICS ---
export async function api_company_metrics(params) {
    return await call_api_endpoint("/endpoints/export/v0/metrics/company-metrics", params);
}

export async function api_person_metrics(params) {
    return await call_api_endpoint("/endpoints/export/v0/metrics/person-metrics", params);
}

export async function api_team_metrics(params) {
    return await call_api_endpoint("/endpoints/export/v0/metrics/team-metrics", params);
}

export async function api_team_sprint_summary(params) {
    return await call_api_endpoint("/endpoints/export/v0/metrics/team-sprint-summary", params);
}

export async function api_unlinked_pull_requests(params) {
    return await call_api_endpoint("/endpoints/export/v0/metrics/unlinked-pull-requests", params);
}

// --- PEOPLE ---
export async function api_list_engineers(params) {
    return await call_api_endpoint("/endpoints/export/v0/people/list-engineers", params);
}

export async function api_search_people(params) {
    return await call_api_endpoint("/endpoints/export/v0/people/search-people", params);
}

// --- TEAMS ---
export async function api_list_teams(params) {
    return await call_api_endpoint("/endpoints/export/v0/teams/list-teams", params);
}

export async function api_search_teams(params) {
    return await call_api_endpoint("/endpoints/export/v0/teams/search-teams", params);
}


// --- HELPER FUNCTIONS ---

// Generic function to call API endpoints
async function call_api_endpoint(endpoint, params) {
    try {
        const queryParams = new URLSearchParams(params).toString();
        const url = `${API_BASE_URL}${endpoint}?${queryParams}`;
        const response = await fetch(url, { headers: HEADERS });

        if (!response.ok) {
            const errorText = await response.text();
            return {
                error: `API request failed with status ${response.status}`,
                message: errorText
            };
        }

        const data = await response.json();
        return data;
    } catch (error) {
        return {
            error: "Failed to make API request",
            message: error.message
        };
    }
}