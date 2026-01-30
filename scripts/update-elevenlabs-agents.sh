#!/bin/bash

# Update ElevenLabs Voice Agents for DIFC Workshop
# This script updates the existing agents with new prompts

# Load environment variables
source ../.env.local

# Agent IDs
IRIS_PART1_ID="agent_9901kg7tna5neqj8e2b93bs96exd"
IRIS_PART2_ID="agent_3601kg7tnc98e3ganmnks67b4vbv"
SALES_INTERVIEW_ID="agent_6201kg7tpy3nerb90mm1cb4wt99e"
PROCUREMENT_INTERVIEW_ID="agent_5601kg7tpz3wfx8bsydbn8kj8dk1"

# ElevenLabs API Key
XI_API_KEY="sk_7b3d61a3949e69526a2a46f967859e4aca2c53469f212589"

echo "Updating ElevenLabs Voice Agents..."

# To run the TypeScript directly:
cd "$(dirname "$0")"
npx ts-node create-elevenlabs-agents.ts update

echo "Done!"
