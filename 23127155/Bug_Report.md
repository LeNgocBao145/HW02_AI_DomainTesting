FR-01 name and email don't have max length

FR-08 does not use a specific upper boundary for total_amount of cart. It can lead to overflow of total_amount variable that it can handle. And shipping_address max length

FR15 it forgot to use upper boundary for price of product

FR20 Product listing and search does not limit length of search keyword