# Copyright (c) 2025, CMO and contributors
# For license information, please see license.txt

# import frappe
from frappe.website.website_generator import WebsiteGenerator


class Vehicle(WebsiteGenerator):
	def before_save(self): # it work only when create a vehicle
		self.set_title()

	def set_title(self):
		self.title = f"{self.make} {self.model}, {self.year}"
		
	def set_published(self):
		self.is_published = True