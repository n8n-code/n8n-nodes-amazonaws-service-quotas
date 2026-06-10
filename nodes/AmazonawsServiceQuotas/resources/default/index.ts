import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Service Quota Template",
					"value": "Associate Service Quota Template",
					"action": "Associate Service Quota Template",
					"description": "Associates your quota request template with your organization. When a new account is created in your organization, the quota increase requests in the template are automatically applied to the account. You can add a quota increase request for any adjustable quota to your template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate"
						}
					}
				},
				{
					"name": "Delete Service Quota Increase Request From Template",
					"value": "Delete Service Quota Increase Request From Template",
					"action": "Delete Service Quota Increase Request From Template",
					"description": "Deletes the quota increase request for the specified quota from your quota request template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate"
						}
					}
				},
				{
					"name": "Disassociate Service Quota Template",
					"value": "Disassociate Service Quota Template",
					"action": "Disassociate Service Quota Template",
					"description": "Disables your quota request template. After a template is disabled, the quota increase requests in the template are not applied to new accounts in your organization. Disabling a quota request template does not apply its quota increase requests.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate"
						}
					}
				},
				{
					"name": "Get AWS Default Service Quota",
					"value": "Get AWS Default Service Quota",
					"action": "Get AWS Default Service Quota",
					"description": "Retrieves the default value for the specified quota. The default value does not reflect any quota increases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota"
						}
					}
				},
				{
					"name": "Get Association For Service Quota Template",
					"value": "Get Association For Service Quota Template",
					"action": "Get Association For Service Quota Template",
					"description": "Retrieves the status of the association for the quota request template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate"
						}
					}
				},
				{
					"name": "Get Requested Service Quota Change",
					"value": "Get Requested Service Quota Change",
					"action": "Get Requested Service Quota Change",
					"description": "Retrieves information about the specified quota increase request.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange"
						}
					}
				},
				{
					"name": "Get Service Quota",
					"value": "Get Service Quota",
					"action": "Get Service Quota",
					"description": "Retrieves the applied quota value for the specified quota. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota"
						}
					}
				},
				{
					"name": "Get Service Quota Increase Request From Template",
					"value": "Get Service Quota Increase Request From Template",
					"action": "Get Service Quota Increase Request From Template",
					"description": "Retrieves information about the specified quota increase request in your quota request template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate"
						}
					}
				},
				{
					"name": "List AWS Default Service Quotas",
					"value": "List AWS Default Service Quotas",
					"action": "List AWS Default Service Quotas",
					"description": "Lists the default values for the quotas for the specified AWS service. A default value does not reflect any quota increases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas"
						}
					}
				},
				{
					"name": "List Requested Service Quota Change History",
					"value": "List Requested Service Quota Change History",
					"action": "List Requested Service Quota Change History",
					"description": "Retrieves the quota increase requests for the specified service.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory"
						}
					}
				},
				{
					"name": "List Requested Service Quota Change History By Quota",
					"value": "List Requested Service Quota Change History By Quota",
					"action": "List Requested Service Quota Change History By Quota",
					"description": "Retrieves the quota increase requests for the specified quota.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota"
						}
					}
				},
				{
					"name": "List Service Quota Increase Requests In Template",
					"value": "List Service Quota Increase Requests In Template",
					"action": "List Service Quota Increase Requests In Template",
					"description": "Lists the quota increase requests in the specified quota request template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate"
						}
					}
				},
				{
					"name": "List Service Quotas",
					"value": "List Service Quotas",
					"action": "List Service Quotas",
					"description": "Lists the applied quota values for the specified AWS service. For some quotas, only the default values are available. If the applied quota value is not available for a quota, the quota is not retrieved.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas"
						}
					}
				},
				{
					"name": "List Services",
					"value": "List Services",
					"action": "List Services",
					"description": "Lists the names and codes for the services integrated with Service Quotas.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListServices"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Returns a list of the tags assigned to the specified applied quota.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource"
						}
					}
				},
				{
					"name": "Put Service Quota Increase Request Into Template",
					"value": "Put Service Quota Increase Request Into Template",
					"action": "Put Service Quota Increase Request Into Template",
					"description": "Adds a quota increase request to your quota request template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate"
						}
					}
				},
				{
					"name": "Request Service Quota Increase",
					"value": "Request Service Quota Increase",
					"action": "Request Service Quota Increase",
					"description": "Submits a quota increase request for the specified quota.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds tags to the specified applied quota. You can include one or more tags to add to the quota.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes tags from the specified applied quota. You can specify one or more tags to remove.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=ServiceQuotasV20190624.UntagResource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.AssociateServiceQuotaTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.AssociateServiceQuotaTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Associate Service Quota Template",
					"value": "ServiceQuotasV20190624.AssociateServiceQuotaTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Delete Service Quota Increase Request From Template",
					"value": "ServiceQuotasV20190624.DeleteServiceQuotaIncreaseRequestFromTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "AWS Region",
			"name": "AwsRegion",
			"type": "string",
			"default": "",
			"description": "The AWS Region.",
			"routing": {
				"send": {
					"property": "AwsRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.DisassociateServiceQuotaTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.DisassociateServiceQuotaTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Disassociate Service Quota Template",
					"value": "ServiceQuotasV20190624.DisassociateServiceQuotaTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.GetAWSDefaultServiceQuota",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Default Service Quota"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.GetAWSDefaultServiceQuota",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Get AWS Default Service Quota",
					"value": "ServiceQuotasV20190624.GetAWSDefaultServiceQuota"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Default Service Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Default Service Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Default Service Quota"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Default Service Quota"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Association For Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Get Association For Service Quota Template",
					"value": "ServiceQuotasV20190624.GetAssociationForServiceQuotaTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Association For Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Association For Service Quota Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.GetRequestedServiceQuotaChange",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Requested Service Quota Change"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.GetRequestedServiceQuotaChange",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Get Requested Service Quota Change",
					"value": "ServiceQuotasV20190624.GetRequestedServiceQuotaChange"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Requested Service Quota Change"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request ID",
			"name": "RequestId",
			"type": "string",
			"default": "",
			"description": "The ID of the quota increase request.",
			"routing": {
				"send": {
					"property": "RequestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Requested Service Quota Change"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Requested Service Quota Change"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuota",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.GetServiceQuota",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Get Service Quota",
					"value": "ServiceQuotasV20190624.GetServiceQuota"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Get Service Quota Increase Request From Template",
					"value": "ServiceQuotasV20190624.GetServiceQuotaIncreaseRequestFromTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "AWS Region",
			"name": "AwsRegion",
			"type": "string",
			"default": "",
			"description": "The AWS Region.",
			"routing": {
				"send": {
					"property": "AwsRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Service Quota Increase Request From Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListAWSDefaultServiceQuotas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListAWSDefaultServiceQuotas",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List AWS Default Service Quotas",
					"value": "ServiceQuotasV20190624.ListAWSDefaultServiceQuotas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List AWS Default Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Requested Service Quota Change History",
					"value": "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "PENDING",
			"description": "The status of the quota increase request.",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "CASE OPENED",
					"value": "CASE_OPENED"
				},
				{
					"name": "APPROVED",
					"value": "APPROVED"
				},
				{
					"name": "DENIED",
					"value": "DENIED"
				},
				{
					"name": "CASE CLOSED",
					"value": "CASE_CLOSED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Requested Service Quota Change History By Quota",
					"value": "ServiceQuotasV20190624.ListRequestedServiceQuotaChangeHistoryByQuota"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "PENDING",
			"description": "The status value of the quota increase request.",
			"options": [
				{
					"name": "PENDING",
					"value": "PENDING"
				},
				{
					"name": "CASE OPENED",
					"value": "CASE_OPENED"
				},
				{
					"name": "APPROVED",
					"value": "APPROVED"
				},
				{
					"name": "DENIED",
					"value": "DENIED"
				},
				{
					"name": "CASE CLOSED",
					"value": "CASE_CLOSED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Requested Service Quota Change History By Quota"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Service Quota Increase Requests In Template",
					"value": "ServiceQuotasV20190624.ListServiceQuotaIncreaseRequestsInTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "AWS Region",
			"name": "AwsRegion",
			"type": "string",
			"default": "",
			"description": "The AWS Region.",
			"routing": {
				"send": {
					"property": "AwsRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quota Increase Requests In Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListServiceQuotas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListServiceQuotas",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Service Quotas",
					"value": "ServiceQuotasV20190624.ListServiceQuotas"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Quotas"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListServices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListServices",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Services",
					"value": "ServiceQuotasV20190624.ListServices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return with a single call. To retrieve the remaining results, if any, make another call with the token returned from this call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Services"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 List Tags For Resource",
					"value": "ServiceQuotasV20190624.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the applied quota for which you want to list tags. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href=\"https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html\">list-service-quotas</a> AWS CLI command or the <a href=\"https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html\">ListServiceQuotas</a> AWS API operation.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Put Service Quota Increase Request Into Template",
					"value": "ServiceQuotasV20190624.PutServiceQuotaIncreaseRequestIntoTemplate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "AWS Region",
			"name": "AwsRegion",
			"type": "string",
			"default": "",
			"description": "The AWS Region.",
			"routing": {
				"send": {
					"property": "AwsRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Desired Value",
			"name": "DesiredValue",
			"type": "number",
			"default": 0,
			"description": "The new, increased value for the quota.",
			"routing": {
				"send": {
					"property": "DesiredValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Service Quota Increase Request Into Template"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.RequestServiceQuotaIncrease",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.RequestServiceQuotaIncrease",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Request Service Quota Increase",
					"value": "ServiceQuotasV20190624.RequestServiceQuotaIncrease"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Code",
			"name": "ServiceCode",
			"type": "string",
			"default": "",
			"description": "The service identifier.",
			"routing": {
				"send": {
					"property": "ServiceCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quota Code",
			"name": "QuotaCode",
			"type": "string",
			"default": "",
			"description": "The quota identifier.",
			"routing": {
				"send": {
					"property": "QuotaCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Desired Value",
			"name": "DesiredValue",
			"type": "number",
			"default": 0,
			"description": "The new, increased value for the quota.",
			"routing": {
				"send": {
					"property": "DesiredValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Request Service Quota Increase"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Tag Resource",
					"value": "ServiceQuotasV20190624.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the applied quota. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href=\"https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html\">list-service-quotas</a> AWS CLI command or the <a href=\"https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html\">ListServiceQuotas</a> AWS API operation.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags that you want to add to the resource.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=ServiceQuotasV20190624.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "ServiceQuotasV20190624.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Service Quotas v20190624 Untag Resource",
					"value": "ServiceQuotasV20190624.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the applied quota that you want to untag. You can get this information by using the Service Quotas console, or by listing the quotas using the <a href=\"https://docs.aws.amazon.com/cli/latest/reference/service-quotas/list-service-quotas.html\">list-service-quotas</a> AWS CLI command or the <a href=\"https://docs.aws.amazon.com/servicequotas/2019-06-24/apireference/API_ListServiceQuotas.html\">ListServiceQuotas</a> AWS API operation.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The keys of the tags that you want to remove from the resource.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
