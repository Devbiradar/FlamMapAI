#!/bin/bash

# This script installs OpenCV dependencies for the Flamapp web application.

# Update package list
sudo apt-get update

# Install required packages
sudo apt-get install -y build-essential cmake git pkg-config
sudo apt-get install -y libjpeg-dev libtiff5-dev libjasper-dev libpng-dev
sudo apt-get install -y libavcodec-dev libavformat-dev libswscale-dev
sudo apt-get install -y libv4l-dev
sudo apt-get install -y libatlas-base-dev gfortran
sudo apt-get install -y python3-dev

# Clone OpenCV and OpenCV contrib repositories
git clone https://github.com/opencv/opencv.git
git clone https://github.com/opencv/opencv_contrib.git

# Create a build directory
cd opencv
mkdir build
cd build

# Configure the build with CMake
cmake -D CMAKE_BUILD_TYPE=Release -D CMAKE_INSTALL_PREFIX=/usr/local -D OPENCV_EXTRA_MODULES_PATH=../../opencv_contrib/modules ..

# Build and install OpenCV
make -j$(nproc)
sudo make install

# Clean up
cd ../../
rm -rf opencv opencv_contrib

echo "OpenCV installation completed successfully."