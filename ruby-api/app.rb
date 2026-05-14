# frozen_string_literal: true

require 'sinatra'
require 'json'
require 'rack/cors'

set :bind, '0.0.0.0'
set :port, ENV.fetch('PORT', 4567)

use Rack::Cors do
  allow do
    origins '*'
    resource '/api/*', headers: :any, methods: %i[get options]
  end
end

before do
  content_type :json
end

helpers do
  def destinations
    file_path = File.expand_path('data/destinations.json', __dir__)
    JSON.parse(File.read(file_path))
  end
end

get '/api/health' do
  { status: 'ok', service: 'nusa-journey-ruby-api' }.to_json
end

get '/api/destinations' do
  destinations.to_json
end

get '/api/destinations/:slug' do
  item = destinations.find { |destination| destination['slug'] == params[:slug] }
  halt 404, { error: 'Destination not found' }.to_json unless item

  item.to_json
end
