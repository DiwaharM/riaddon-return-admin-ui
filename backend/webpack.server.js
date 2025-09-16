const path = require('path');
const nodeExternals = require('webpack-node-externals');
const { ModuleFederationPlugin } = require('webpack').container;
const { dependencies } = require("../package.json");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './index.js',
  target: 'node',
    mode: 'production',
    // mode: 'development',
  externals: [nodeExternals()],
  output: {
    path: path.resolve(__dirname, './server-build'),
    filename: 'index.js',
    publicPath: '/'
  },
  module: {
    rules: [
      {
        test: /\.(png|jpg)$/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 3 * 1024
          }
        }
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'
        ]
      },
      {
        test: /\.css$/,
        use: [
            { loader: MiniCssExtractPlugin.loader },
            { loader: 'css-loader' }
        ]
    },
      {
        test: /\.(js|jsx)?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/env', ["@babel/preset-react", { "runtime": "automatic" }]],
            plugins: ['@babel/plugin-proposal-class-properties']
          }
        }
      },
      {
        test: /\.hbs$/,
        use: [
            'handlebars-loader'
        ]
    }
    ]
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].[contenthash].css'
    }),
    new CleanWebpackPlugin(),
    new ModuleFederationPlugin({
      name: "App",
      filename: 'remoteEntry.js',
      remotes: {
        // SettingApp: 'SettingApp@https://ayen0c9i69.execute-api.ap-south-1.amazonaws.com/qa/remoteEntry.js',  //qa
        // ProductApp: 'ProductApp@https://yrw3d5mm60.execute-api.ap-south-1.amazonaws.com/qa/remoteEntry.js',  //qa
        // OrderApp: 'OrderApp@https://uw12paywtc.execute-api.ap-south-1.amazonaws.com/qa/remoteEntry.js',
        // InventoryApp: 'InventoryApp@https://a2bjsxy4kk.execute-api.ap-south-1.amazonaws.com/qa/remoteEntry.js',

        // SettingApp: 'SettingApp@https://0ruz6jyn61.execute-api.ap-south-1.amazonaws.com/prod/remoteEntry.js', // prod
        // ProductApp: 'ProductApp@https://ip5sasp6qe.execute-api.ap-south-1.amazonaws.com/prod/remoteEntry.js',  // prod
        // InventoryApp: 'InventoryApp@https://ynutophsd3.execute-api.ap-south-1.amazonaws.com/prod/remoteEntry.js',
        // OrderApp: 'OrderApp@https://07177fopzd.execute-api.ap-south-1.amazonaws.com/prod/remoteEntry.js',
        // path
      },
    })
  ]

};