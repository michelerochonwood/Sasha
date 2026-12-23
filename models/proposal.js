const mongoose = require("mongoose");
const analysisConversationSchema =
  require(
    './analysisconversation'
  );


/* =====================================================
   COLOR TEAM REVIEW NOTES
===================================================== */

const reviewNoteSchema = new mongoose.Schema({

  originalName: {
    type: String,
    required: true
  },

  cloudinaryPublicId: {
    type: String,
    required: true
  },

  cloudinaryUrl: {
    type: String,
    required: true
  },

  cloudinaryResourceType: {
    type: String,
    default: 'raw'
  },

  cloudinaryDeliveryType: {
    type: String,
    default: 'authenticated'
  },

  mimeType: {
    type: String,
    default: ''
  },

  size: {
    type: Number,
    default: 0
  },

  uploadedAt: {
    type: Date,
    default: Date.now
  },

  reviewType: {
    type: String,
    enum: ['blue', 'pink', 'gold', 'red'],
    required: true
  }

});


/* =====================================================
   COLOR TEAM REVIEW FINDINGS
===================================================== */

const reviewFindingSchema = new mongoose.Schema({

  title: {
    type: String,
    trim: true,
    required: true
  },

  description: {
    type: String,
    trim: true,
    default: ''
  },

  recommendedAction: {
    type: String,
    trim: true,
    default: ''
  },

  relatedSection: {
    type: String,
    trim: true,
    default: ''
  },

  sourceNoteIds: [{
    type: mongoose.Schema.Types.ObjectId
  }],

  sourceExcerpt: {
    type: String,
    trim: true,
    default: ''
  },

  status: {
    type: String,
    enum: ['open', 'addressed', 'skipped'],
    default: 'open'
  },

  resolutionNotes: {
    type: String,
    trim: true,
    default: ''
  },

  resolvedAt: {
    type: Date,
    default: null
  },

  resolvedBy: {
    type: String,
    trim: true,
    default: ''
  },

  resolvedByUserId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});


/* =====================================================
   COLOR TEAM REVIEWS
===================================================== */


const colorTeamReviewSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: [
      'not_started',
      'not_required',
      'notes_uploaded',
      'complete'
    ],
    default: 'not_started'
  },

  reviewNotes: {
    type: [reviewNoteSchema],
    default: []
  },

  findings: {
  type: [reviewFindingSchema],
  default: []
},

  summary: {
    type: String,
    trim: true,
    default: ''
  },

  summarizedAt: {
    type: Date,
    default: null
  },

  completedAt: {
    type: Date,
    default: null
  },

  completedBy: {
    type: String,
    trim: true,
    default: ''
  },

  completedByUserId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  }
}, {
  _id: false
});




const proposalSchema = new mongoose.Schema(
  {

    /* =====================================================
       SCHEMA VERSION
    ===================================================== */

    schemaVersion: {
      type: Number,
      default: 2,
      required: true
    },


    /* =====================================================
       ORGANIZATION
    ===================================================== */

    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true
    },


    /* =====================================================
       PROPOSAL IDENTITY
    ===================================================== */

    proposalName: {
      type: String,
      trim: true,
      required: true
    },

    clientName: {
      type: String,
      trim: true,
      default: ""
    },

    rfpNumber: {
      type: String,
      trim: true,
      default: ""
    },

    submissionDeadline: {
      type: Date,
      default: null
    },

    pursuitDocuments: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PursuitDocument'
  }
],


    /* =====================================================
       STATUS
    ===================================================== */

    proposalStatus: {
      type: String,

      enum: [
        "new",
        "planning",
        "writing",
        "review",
        "submitted",
        "won",
        "lost",
        "withdrawn",
        "cancelled"
      ],

      default: "new"
    },



    /* =====================================================
   PURSUIT MANAGEMENT
===================================================== */



proposalManager: {

  name: {
    type: String,
    trim: true,
    default: ""
  },

  email: {
    type: String,
    trim: true,
    lowercase: true,
    default: ""
  },

  milestoneReminderPreference: {
    type: String,

    enum: [
      "dashboard",
      "email"
    ],

    default: "dashboard"
  }

},


proposalTeam: [
  {
    name: {
      type: String,
      trim: true,
      default: ""
    },

    role: {
      type: String,
      trim: true,
      default: ""
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    }
  }
],


effortLevel: {
  type: String,

  enum: [
    "minimal",
    "usual",
    "full"
  ],

  default: "usual"
},

effortLevelDecidedAt: {
  type: Date,
  default: null
},

/* =====================================================
   INTERNAL PURSUIT CUTOFFS
===================================================== */

internalCutoffs: {

  goNoGo: {
    type: Date,
    default: null
  },

  effortLevel: {
    type: Date,
    default: null
  },

  outline: {
    type: Date,
    default: null
  },

  winStrategy: {
    type: Date,
    default: null
  },

  recommendationBasis: {
    type: String,
    trim: true,
    default: 'remaining_time_20_percent'
  },

  committedAt: {
    type: Date,
    default: null
  }

},
/* =====================================================
   PURSUIT WORKFLOW
===================================================== */

workflowStages: [
  {
    stage: {
      type: String,

      enum: [
        "create",
        "analyze",
        "go_no_go",
        "plan",
        "win_strategy",
        "outline",
        "write",
        "review",
        "submission",
        "outcome"
      ],

      required: true
    },

    status: {
      type: String,

      enum: [
        "not_started",
        "in_progress",
        "complete",
        "skipped"
      ],

      default: "not_started"
    },

    completedAt: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  }
],


tasks: [
  {
    title: {
      type: String,
      trim: true,
      required: true
    },

    stage: {
      type: String,
      trim: true,
      default: ""
    },

    assignedTo: {
      type: String,
      trim: true,
      default: ""
    },

    dueDate: {
      type: Date,
      default: null
    },

    status: {
      type: String,

      enum: [
        "not_started",
        "in_progress",
        "complete",
        "skipped"
      ],

      default: "not_started"
    },

    completedAt: {
      type: Date,
      default: null
    }
  }
],

/* =====================================================
   CHANGE IMPACTS
===================================================== */

changeImpacts: [
  {
    changeType: {
      type: String,

      enum: [
        'submission_deadline',
        'evaluation_criteria',
        'submission_requirements',
        'scope',
        'team_requirements',
        'pricing_requirements',
        'other'
      ],

      required: true
    },


    sourceDocument: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PursuitDocument',
      default: null
    },


    detectedAt: {
      type: Date,
      default: Date.now
    },


    previousValue: {
      type: String,
      trim: true,
      default: ''
    },


    newValue: {
      type: String,
      trim: true,
      default: ''
    },


    summary: {
      type: String,
      trim: true,
      default: ''
    },


    affectedAreas: [
      {
        type: String,

        enum: [
          'dashboard',
          'analysis',
          'schedule',
          'milestones',
          'production',
          'tasks',
          'outline',
          'content',
          'review'
        ]
      }
    ],


    status: {
      type: String,

      enum: [
        'pending_review',
        'accepted',
        'dismissed'
      ],

      default: 'pending_review'
    },


    reviewedAt: {
      type: Date,
      default: null
    },

    /* =================================================
   PROPOSED PLAN CHANGES
================================================= */

proposedChanges: {

  schedule: {
    type: String,
    default: ''
  },

  responsibilities: {
  type: String,
  default: ''
},


  milestones: {
    type: String,
    default: ''
  },


  production: {
    type: String,
    default: ''
  },


  tasks: [
    {
      taskId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null
      },

      title: {
        type: String,
        trim: true,
        default: ''
      },

      previousDueDate: {
        type: Date,
        default: null
      },

      proposedDueDate: {
        type: Date,
        default: null
      }
    }
  ],

  generatedAt: {
    type: Date,
    default: null
  }
}
  }
],
    /* =====================================================
       SOURCE DOCUMENTS
    ===================================================== */

    sourceDocuments: [
      {
        title: {
          type: String,
          trim: true,
          default: ""
        },

        documentType: {
          type: String,
          trim: true,
          default: ""
        },

        fileName: {
          type: String,
          trim: true,
          default: ""
        },

        fileUrl: {
          type: String,
          trim: true,
          default: ""
        },

        uploadedAt: {
          type: Date,
          default: Date.now
        },

        processedBySasha: {
          type: Boolean,
          default: false
        }
      }
    ],


    /* =====================================================
       SASHA WORK PRODUCTS
    ===================================================== */

rfpAnalysis: {
  type: mongoose.Schema.Types.Mixed,
  default: {}
},

/* =====================================================
   PROPOSAL PLAN
===================================================== */

plan: {
  type: mongoose.Schema.Types.Mixed,
  default: () => ({
    schedule: [],
    responsibilities: [],
    milestones: [],
    production: [],
    practices: {}
  })
},

/* =====================================================
   WIN STRATEGY
===================================================== */

winStrategy: {
  type: mongoose.Schema.Types.Mixed,
  default: () => ({
    client: '',
    project: '',
    issues: '',
    criticalSuccessFactors: '',
    unknowns: '',
    relevantExperience: '',
    evidence: '',
    team: '',
    differentiation: '',
    winArgument: '',
    clientPriorities: '',
    relevantOffer: '',
    projectEvidence: '',
    personnelEvidence: '',
    summary: '',
    updatedAt: null
  })
},

/* =====================================================
   USER OVERRIDES
===================================================== */

userOverrides: [
  {
    workProduct: {
      type: String,
      default: ''
    },

    target: {
      type: String,
      default: ''
    },

    summary: {
      type: String,
      default: ''
    },

    complianceConflict: {
      type: Boolean,
      default: false
    },

    complianceNote: {
      type: String,
      default: ''
    },

    active: {
      type: Boolean,
      default: true
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  }
],


/* =====================================================
   GO / NO GO
===================================================== */

goNoGo: {

  recommendation: {
    type: String,

    enum: [
      '',
      'go',
      'no_go',
      'go_and_get'
    ],

    default: ''
  },

  confidence: {
    type: String,

    enum: [
      '',
      'low',
      'medium',
      'high'
    ],

    default: ''
  },

  rationale: {
    type: String,
    trim: true,
    default: ''
  },

  strengths: [
    {
      type: String,
      trim: true
    }
  ],

  concerns: [
    {
      type: String,
      trim: true
    }
  ],

  conditions: [
    {
      type: String,
      trim: true
    }
  ],

  recommendedAt: {
    type: Date,
    default: null
  },


  /* =================================================
     PURSUIT TEAM DECISION
  ================================================== */

  decision: {
    type: String,

    enum: [
      '',
      'go',
      'no_go',
      'go_and_get'
    ],

    default: ''
  },

  decisionNotes: {
    type: String,
    trim: true,
    default: ''
  },

  decidedBy: {
    type: String,
    trim: true,
    default: ''
  },

  decidedAt: {
    type: Date,
    default: null
  }

},



outline: {
  type: mongoose.Schema.Types.Mixed,
  default: {}
},


/* =====================================================
   SUPPORTING MATERIALS
===================================================== */

supportingMaterials: [
  {

    title: {
      type: String,
      trim: true,
      default: ''
    },


    category: {
      type: String,

      enum: [
        'required_appendix',
        'recommended_appendix',
        'conditional_appendix',
        'separate_submission',
        'portal_submission',
        'pre_award',
        'post_award'
      ],

      required: true
    },


    reason: {
      type: String,
      trim: true,
      default: ''
    },


    rfpBasis: {
      type: String,
      trim: true,
      default: ''
    },


    relatedSection: {
      type: String,
      trim: true,
      default: ''
    },


    pageCountTreatment: {
      type: String,

      enum: [
        'counted',
        'excluded',
        'not_applicable',
        'unknown'
      ],

      default: 'unknown'
    },


    pageCountBasis: {
      type: String,
      trim: true,
      default: ''
    },


    status: {
      type: String,

      enum: [
        'suggested',
        'accepted',
        'rejected',
        'required',
        'completed'
      ],

      default: 'suggested'
    },


    notes: {
      type: String,
      trim: true,
      default: ''
    }

  }
],



/* =====================================================
   COLOR TEAM REVIEWS
===================================================== */

reviews: {
  blue: {
    type: colorTeamReviewSchema,
    default: () => ({
      status: 'not_started'
    })
  },

  pink: {
    type: colorTeamReviewSchema,
    default: () => ({
      status: 'not_started'
    })
  },

  gold: {
    type: colorTeamReviewSchema,
    default: () => ({
      status: 'not_required'
    })
  },

  red: {
    type: colorTeamReviewSchema,
    default: () => ({
      status: 'not_started'
    })
  }
},

/* =====================================================
   OVERALL HUMAN REVIEW CONFIRMATION
===================================================== */

humanReview: {
  // Paste the complete humanReview fields here
},


/* =====================================================
   FINAL QUALITY SIGN-OFFS
===================================================== */

finalQuality: {

  compliance: {
    completed: {
      type: Boolean,
      default: false
    },

    completedAt: {
      type: Date,
      default: null
    },

    completedBy: {
      type: String,
      trim: true,
      default: ''
    },

    completedByUserId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    }
  },

  proofreading: {
    completed: {
      type: Boolean,
      default: false
    },

    completedAt: {
      type: Date,
      default: null
    },

    completedBy: {
      type: String,
      trim: true,
      default: ''
    },

    completedByUserId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    }
  },

  consistency: {
    completed: {
      type: Boolean,
      default: false
    },

    completedAt: {
      type: Date,
      default: null
    },

    completedBy: {
      type: String,
      trim: true,
      default: ''
    },

    completedByUserId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    }
  },

  submissionReadiness: {
    completed: {
      type: Boolean,
      default: false
    },

    completedAt: {
      type: Date,
      default: null
    },

    completedBy: {
      type: String,
      trim: true,
      default: ''
    },

    completedByUserId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    }
  }

},






/* =====================================================
   PROPOSAL WRITING SECTIONS
===================================================== */

contentSections: [
  {
    sectionId: {
      type: String,
      trim: true,
      default: ""
    },

    title: {
      type: String,
      trim: true,
      required: true
    },

    order: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: [
        "not_started",
        "in_progress",
        "ready_for_review",
        "reviewed",
        "final"
      ],
      default: "not_started"
    },

    content: {
      type: String,
      default: ""
    },

    notes: {
      type: String,
      default: ""
    },

    updatedAt: {
      type: Date,
      default: Date.now
    },

    /* =================================================
       SECTION COMPLIANCE REVIEW
    ================================================= */

    complianceLastCheckedAt: {
      type: Date,
      default: null
    }

  }
],


/* =====================================================
   ANALYSIS CONVERSATION
===================================================== */

analysisMessages: {
  type: [analysisConversationSchema],
  default: []
},

/* =====================================================
   PLAN CONVERSATION
===================================================== */

planMessages: {
  type: [analysisConversationSchema],
  default: []
},


/* =====================================================
   WRITING FLAGS
   Internal findings, excluded from proposal narrative
===================================================== */

writingFlags: [
  {
    sectionId: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: [
        'evidence_gap',
        'compliance_risk',
        'action_required'
      ],
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    actionRequired: {
      type: String,
      trim: true,
      default: ''
    },

    status: {
      type: String,
      enum: [
        'open',
        'resolved',
        'dismissed'
      ],
      default: 'open'
    },

    source: {
      type: String,
      trim: true,
      default: 'sasha_write'
    },

    createdAt: {
      type: Date,
      default: Date.now
    },

    resolvedAt: {
      type: Date,
      default: null
    },

    resolutionNotes: {
      type: String,
      trim: true,
      default: ''
    }
  }
],


/* =====================================================
   WRITE CONVERSATION
===================================================== */

writeMessages: [
  {
    sectionId: {
      type: String,
      required: true,
      trim: true
    },

    role: {
      type: String,
      enum: [
        "user",
        "assistant"
      ],
      required: true
    },

    content: {
      type: String,
      required: true
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  }
],



/* =====================================================
   ANALYSIS CONVERSATION
===================================================== */

analysisMessages: {
  type: [
    analysisConversationSchema
  ],

  default: []
},

/* =====================================================
   PLAN CONVERSATION
===================================================== */

planMessages: [
  analysisConversationSchema
],


    /* =====================================================
       FINAL PROPOSAL
    ===================================================== */

    proposalDocuments: [
      {
        title: {
          type: String,
          trim: true,
          default: ""
        },

        fileName: {
          type: String,
          trim: true,
          default: ""
        },

        fileUrl: {
          type: String,
          trim: true,
          default: ""
        },

        uploadedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],


/* =====================================================
   OUTCOME
===================================================== */

outcome: {

  /* =================================================
     RESULT
  ================================================= */

  status: {
    type: String,

    enum: [
      "pending",
      "won",
      "lost",
      "withdrawn",
      "cancelled",
      "unknown"
    ],

    default: "pending"
  },


  decisionDate: {
    type: Date,
    default: null
  },


  successfulProponent: {
    type: String,
    trim: true,
    default: ""
  },


  winningPrice: {
    type: Number,
    default: null
  },


  ourPrice: {
    type: Number,
    default: null
  },


  contractValue: {
    type: Number,
    default: null
  },

  /* =================================================
     INTERNAL OBSERVATIONS
  ================================================= */

  internalObservations: {
    type: String,
    trim: true,
    default: ""
  },
  
  /* =================================================
     CLIENT DEBRIEF
  ================================================= */

  debrief: {

    date: {
      type: Date,
      default: null
    },


    providedBy: {
      type: String,
      trim: true,
      default: ""
    },


    sourceType: {
      type: String,

      enum: [
        "",
        "written",
        "verbal",
        "formal_debrief",
        "evaluation_scores",
        "internal"
      ],

      default: ""
    },


    rawNotes: {
      type: String,
      trim: true,
      default: ""
    }

  },


  /* =================================================
     EVALUATION RESULTS
  ================================================= */

  evaluationResults: [
    {

      criterion: {
        type: String,
        trim: true,
        default: ""
      },


      ourScore: {
        type: Number,
        default: null
      },


      maxScore: {
        type: Number,
        default: null
      },


      winningScore: {
        type: Number,
        default: null
      },


      comments: {
        type: String,
        trim: true,
        default: ""
      }

    }
  ],


  /* =================================================
     OUTCOME FACTORS
  ================================================= */

  outcomeFactors: [
    {

      category: {
        type: String,

        enum: [
          "team",
          "experience",
          "project_understanding",
          "methodology",
          "schedule",
          "price",
          "presentation",
          "compliance",
          "relationship",
          "interview",
          "technical_approach",
          "other"
        ],

        required: true
      },


      impact: {
        type: String,

        enum: [
          "positive",
          "negative",
          "neutral"
        ],

        required: true
      },


      summary: {
        type: String,
        trim: true,
        default: ""
      },


      sourceType: {
        type: String,

        enum: [
          "client_debrief",
          "evaluation_scores",
          "award_information",
          "internal_assessment",
          "other"
        ],

        default: "internal_assessment"
      },


      sourceDetail: {
        type: String,
        trim: true,
        default: ""
      }

    }
  ],


  /* =================================================
     LESSONS LEARNED
  ================================================= */

  lessons: {

    repeat: [
      {
        type: String,
        trim: true
      }
    ],


    change: [
      {
        type: String,
        trim: true
      }
    ],


    watchFor: [
      {
        type: String,
        trim: true
      }
    ]

  },


  /* =================================================
     OUTCOME CONVERSATION
  ================================================= */

  chatMessages: {
    type: [
      analysisConversationSchema
    ],

    default: []
  },


/* =================================================
   GENERAL NOTES
================================================= */

notes: {
  type: String,
  trim: true,
  default: ""
},

/* =================================================
   OUTCOME DOCUMENTS
================================================= */

documents: [
  {
    documentType: {
      type: String,
      enum: [
        'client_debrief',
        'lessons_learned'
      ],
      required: true
    },

    originalName: {
      type: String,
      required: true
    },

    cloudinaryPublicId: {
      type: String,
      required: true
    },

    cloudinaryUrl: {
      type: String,
      required: true
    },

    cloudinaryResourceType: {
      type: String,
      default: 'raw'
    },

    cloudinaryDeliveryType: {
      type: String,
      default: 'authenticated'
    },

    mimeType: {
      type: String,
      default: ''
    },

    size: {
      type: Number,
      default: 0
    },

    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }
],

/* =================================================
   SASHA'S LESSONS LEARNED
================================================= */

sashaLessons: {
  summary: {
    type: String,
    default: ''
  },

  generatedAt: {
    type: Date,
    default: null
  },

  approved: {
    type: Boolean,
    default: false
  },

  approvedAt: {
    type: Date,
    default: null
  }
}

},

    


    /* =====================================================
       SEARCH
    ===================================================== */

    searchKeywords: [
      {
        type: String,
        trim: true
      }
    ],

    aiSummary: {
      type: String,
      trim: true,
      default: ""
    }

  },

  {
    timestamps: true
  }
);


module.exports =
  mongoose.model(
    "Proposal",
    proposalSchema
  );