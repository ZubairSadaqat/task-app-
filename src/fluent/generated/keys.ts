import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '23e7493cffa84e2d9fab356680c7e3b8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2070c71cca3e423086f60afafdb7f859'
                    }
                    'sample-task-1': {
                        table: 'x_1521969_task_man_todo_task'
                        id: '7f69d8fdd3834cc7bd07bd27adc6b431'
                    }
                    'sample-task-2': {
                        table: 'x_1521969_task_man_todo_task'
                        id: '50f84ad2febb4a088153ae5d06dbcbcb'
                    }
                    'sample-task-3': {
                        table: 'x_1521969_task_man_todo_task'
                        id: 'ab4c695a35e54269a943be8abab7b3e7'
                    }
                    'sample-task-4': {
                        table: 'x_1521969_task_man_todo_task'
                        id: '2bc7d0267fb94380a1f3d8de22641c22'
                    }
                    'sample-task-5': {
                        table: 'x_1521969_task_man_todo_task'
                        id: 'c57fa3d8a3ad47b686b9b6fab149825b'
                    }
                    'todo-app-page': {
                        table: 'sys_ui_page'
                        id: 'b0980d8be89c4d37b6a556dbb7cecab3'
                    }
                    'x_1521969_task_man/main': {
                        table: 'sys_ux_lib_asset'
                        id: '303b46bf0bca42c2868205d4f8667c25'
                    }
                    'x_1521969_task_man/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: 'e3082e389b984b3fbe32cda7b77a1b8d'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '4032d25712c34f1e8adf4c00f3ec8378'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'created_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5da70071599245a2b4c3b724afcdba9d'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '65ce33db694b482ebfe1f9a95ddb0c8f'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'created_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '685a2aa44e4d4bb5b124a4104256aca2'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'task_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6eb62febc8f544d799844560d8577761'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'priority'
                            value: 'high'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '818efb45cbbe4fa58b9b6f7a55ad7eb2'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '867db2c5ebc3468d8de361101598634c'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '87339362872d407bb84e0a6c5067483b'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8aefe285b4ee469f8127d7c512f24466'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8e1bdfc5a7554515b96d3f2a17dc9632'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'due_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '97c1652c9f6d402d9377b536188bfd38'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'priority'
                            value: 'low'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ebc6ce03eb6431689ffd40799c7d017'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a10cf55b7b234a999ad57f3738f34f88'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a73aba29199d4ac19ec91bae863c64c9'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'priority'
                            value: 'medium'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b56082ed0d6545c0879b4060c00b11c9'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b959279496c148478ca1efc4a9ff7f54'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c1ebaed1735943dc802e36f90a64b8a7'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cb7f81a50c784caebe489adb38ef2f53'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1bd706cf7c64d7dabc914ed183b58df'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd38dba2625204edf8b033910ee10547e'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e38a5f3b8ec54f8fb4a92c9789ed72ec'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'task_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f99307fbf0e748c39ecb472ac5ec4498'
                        key: {
                            name: 'x_1521969_task_man_todo_task'
                            element: 'priority'
                        }
                    },
                ]
            }
        }
    }
}
