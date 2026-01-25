#!/bin/bash

# YellowCab Android APK Build Script
# This script automates the APK build process using EAS

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="YellowCab"
PACKAGE_ID="com.yellowcab.app"
VERSION="1.0.0"
BUILD_DIR="./builds"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     YellowCab Android APK Build Script                    ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if running from correct directory
if [ ! -f "eas.json" ]; then
    echo -e "${RED}Error: eas.json not found. Run this script from the project root.${NC}"
    exit 1
fi

# Function to check prerequisites
check_prerequisites() {
    echo -e "${YELLOW}Checking prerequisites...${NC}"
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        echo -e "${RED}Error: Node.js is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Node.js version: $(node --version)${NC}"
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}Error: npm is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ npm version: $(npm --version)${NC}"
    
    # Check EAS CLI
    if ! command -v eas &> /dev/null; then
        echo -e "${YELLOW}Installing EAS CLI...${NC}"
        npm install -g eas-cli
    fi
    echo -e "${GREEN}✓ EAS CLI version: $(eas --version)${NC}"
}

# Function to check login status
check_login() {
    echo ""
    echo -e "${YELLOW}Checking EAS login status...${NC}"
    
    if eas whoami &> /dev/null; then
        echo -e "${GREEN}✓ Logged in as: $(eas whoami)${NC}"
        return 0
    else
        echo -e "${YELLOW}⚠ Not logged in to EAS${NC}"
        echo -e "${YELLOW}Please run: eas login${NC}"
        return 1
    fi
}

# Function to install dependencies
install_dependencies() {
    echo ""
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm ci
    echo -e "${GREEN}✓ Dependencies installed${NC}"
}

# Function to configure EAS build
configure_build() {
    echo ""
    echo -e "${YELLOW}Configuring EAS build...${NC}"
    
    if [ -f "eas.json" ]; then
        echo -e "${GREEN}✓ EAS configuration already exists${NC}"
    else
        eas build:configure --platform android --non-interactive
    fi
}

# Function to build APK
build_apk() {
    local profile=$1
    local profile_dir="${BUILD_DIR}/${profile}"
    
    echo ""
    echo -e "${YELLOW}Building ${profile} APK...${NC}"
    
    # Create directory if it doesn't exist
    mkdir -p "${profile_dir}"
    
    # Run EAS build
    eas build \
        --platform android \
        --profile "${profile}" \
        --non-interactive \
        --output-path "${profile_dir}/"
    
    echo -e "${GREEN}✓ ${profile} APK build completed${NC}"
}

# Function to update checksums
update_checksums() {
    echo ""
    echo -e "${YELLOW}Generating checksums...${NC}"
    
    cd "${BUILD_DIR}"
    
    # Create checksums file
    > checksums.md5
    > checksums.sha256
    
    for apk in *.apk; do
        if [ -f "$apk" ]; then
            echo "Generating checksum for $apk..."
            md5sum "$apk" >> checksums.md5
            sha256sum "$apk" >> checksums.sha256
        fi
    done
    
    cd "${REPO_DIR}"
    echo -e "${GREEN}✓ Checksums generated${NC}"
}

# Function to update metadata
update_metadata() {
    echo ""
    echo -e "${YELLOW}Updating build metadata...${NC}"
    
    local build_date=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
    
    cat > "${REPO_DIR}/docs/build-metadata.json" << EOF
{
  "appName": "${APP_NAME}",
  "packageId": "${PACKAGE_ID}",
  "version": "${VERSION}",
  "versionCode": 1,
  "expoSdk": "~51.0.22",
  "reactNative": "0.74.3",
  "buildDate": "${build_date}",
  "buildProfile": "${1:-production}",
  "buildType": "apk",
  "platform": "android",
  "minSdkVersion": 24,
  "targetSdkVersion": 34,
  "buildTool": "EAS Build",
  "easCliVersion": "$(eas --version | grep -oP '\d+\.\d+\.\d+')",
  "architecture": "universal",
  "buildStatus": {
    "debug": "$( [ -f "${BUILD_DIR}/debug/yellowcab-debug.apk" ] && echo 'completed' || echo 'not-built' )",
    "release": "$( [ -f "${BUILD_DIR}/production/yellowcab-release.apk" ] && echo 'completed' || echo 'not-built' )"
  }
}
EOF
    
    echo -e "${GREEN}✓ Build metadata updated${NC}"
}

# Function to display summary
display_summary() {
    echo ""
    echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║                    Build Summary                           ║${NC}"
    echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
    
    echo ""
    echo -e "${GREEN}App:${NC} ${APP_NAME}"
    echo -e "${GREEN}Package ID:${NC} ${PACKAGE_ID}"
    echo -e "${GREEN}Version:${NC} ${VERSION}"
    echo ""
    
    echo -e "${YELLOW}Build Artifacts:${NC}"
    if [ -d "${BUILD_DIR}" ]; then
        find "${BUILD_DIR}" -name "*.apk" -exec ls -lh {} \;
    else
        echo "  No builds found"
    fi
    
    echo ""
    echo -e "${YELLOW}Documentation:${NC}"
    echo "  - README.md: Installation and usage instructions"
    echo "  - docs/build-metadata.json: Build details"
    echo ""
    
    echo -e "${YELLOW}Next Steps:${NC}"
    echo "  1. Copy APK files to the apk-repo/builds/ directory"
    echo "  2. Commit and push changes to the apk repository"
    echo "  3. Test APK on Android device"
}

# Main execution
main() {
    local build_type=${1:-"production"}
    
    echo -e "${BLUE}Starting YellowCab APK build (${build_type} profile)...${NC}"
    echo ""
    
    check_prerequisites
    
    if ! check_login; then
        echo ""
        echo -e "${RED}Please log in to EAS before building.${NC}"
        echo -e "${YELLOW}Run: eas login${NC}"
        exit 1
    fi
    
    install_dependencies
    configure_build
    build_apk "${build_type}"
    update_checksums
    update_metadata "${build_type}"
    display_summary
    
    echo ""
    echo -e "${GREEN}Build process completed successfully!${NC}"
}

# Parse arguments
case "${1}" in
    -h|--help)
        echo "Usage: $0 [build-profile]"
        echo ""
        echo "Build profiles:"
        echo "  development  - Development build with dev client"
        echo "  preview      - Preview build for internal testing"
        echo "  production   - Production build (default)"
        echo ""
        echo "Examples:"
        echo "  $0              # Build production APK"
        echo "  $0 development  # Build development APK"
        exit 0
        ;;
    *)
        main "${1:-production}"
        ;;
esac
